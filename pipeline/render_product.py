"""
LumaPack 3D — Reusable E-Commerce Product Rendering Pipeline (Blender 5.3 + RTX 5090 OptiX)

Usage:
    blender -b --factory-startup -P render_product.py -- \
        --template serum_bottle \
        --label ../labels/aura_serum_label.png \
        --name aura_serum \
        --out ../outputs \
        --res 1600 \
        --samples 128 \
        --export-glb \
        --turntable

Templates:
    - serum_bottle   : Luxury 30mL frosted glass dropper bottle with golden liquid, ribbed gold collar & silicone bulb
    - supplement_jar : Matte obsidian clinical supplement bottle with knurled metallic screw cap
    - beverage_can   : 330mL sleek aluminum craft beverage can with sculpted pull-tab & chilled condensation droplets
"""

import argparse
import math
import os
import random
import sys

import bpy
import bmesh
from mathutils import Vector, Euler


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1:]
    else:
        argv = []
    parser = argparse.ArgumentParser(description="LumaPack 3D E-Commerce Render Pipeline")
    parser.add_argument("--template", choices=["serum_bottle", "supplement_jar", "beverage_can"], default="serum_bottle")
    parser.add_argument("--label", required=True, help="Path to 2D client label PNG/JPG")
    parser.add_argument("--name", default="product", help="Output base name")
    parser.add_argument("--out", default="../outputs", help="Output root directory")
    parser.add_argument("--res", type=int, default=1600, help="Square hero resolution (e.g. 1600 or 2048)")
    parser.add_argument("--samples", type=int, default=128, help="Cycles samples for hero render")
    parser.add_argument("--export-glb", action="store_true", help="Export clean .glb for Shopify/Three.js web viewer")
    parser.add_argument("--turntable", action="store_true", help="Render 360-degree MP4 turntable video")
    parser.add_argument("--turntable-frames", type=int, default=72, help="Number of frames for 360 turntable")
    parser.add_argument("--white-shot", action="store_true", help="Also render pure-white Amazon FBA packshot")
    parser.add_argument("--detail-shot", action="store_true", help="Also render macro detail close-up")
    parser.add_argument("--save-blend", action="store_true", help="Save packed .blend studio scene")
    return parser.parse_args(argv)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def set_bsdf(bsdf, name, value):
    if name in bsdf.inputs:
        bsdf.inputs[name].default_value = value


def configure_cycles_optix(samples=128, res_x=1600, res_y=1600):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences

    gpu_ready = False
    for backend in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = backend
            prefs.get_devices()
            gpus = [d for d in prefs.devices if d.type == backend]
            if gpus:
                for d in prefs.devices:
                    d.use = (d.type == backend)
                scene.cycles.device = "GPU"
                print(f"[LumaPack] Cycles GPU enabled: {backend} -> {[g.name for g in gpus]}")
                gpu_ready = True
                break
        except Exception as exc:
            print(f"[LumaPack] Backend {backend} probe failed: {exc}")

    if not gpu_ready:
        prefs.compute_device_type = "NONE"
        scene.cycles.device = "CPU"
        print("[LumaPack] Fallback to CPU rendering")

    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.015
    scene.cycles.use_denoising = True
    for attr, val in (("denoiser", "OPENIMAGEDENOISE"), ("denoising_input_passes", "RGB_ALBEDO_NORMAL")):
        if hasattr(scene.cycles, attr):
            try:
                setattr(scene.cycles, attr, val)
            except Exception:
                pass

    scene.cycles.max_bounces = 10
    scene.cycles.diffuse_bounces = 4
    scene.cycles.glossy_bounces = 6
    scene.cycles.transmission_bounces = 10
    scene.cycles.transparent_max_bounces = 8
    scene.cycles.sample_clamp_indirect = 8.0

    scene.render.resolution_x = res_x
    scene.render.resolution_y = res_y
    scene.render.resolution_percentage = 100
    if hasattr(scene.render, "use_persistent_data"):
        scene.render.use_persistent_data = True

    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"

    # AgX studio filmic color management
    try:
        scene.view_settings.view_transform = "AgX"
        for look in ("AgX - Medium High Contrast", "AgX - Punchy", "AgX - Base Contrast"):
            try:
                scene.view_settings.look = look
                break
            except Exception:
                continue
    except Exception:
        pass
    scene.view_settings.exposure = -0.15


def create_lathe_mesh(name, profile_rz, segments=96, cap_bottom=True, cap_top=True):
    """Build a watertight revolved mesh from [(r, z), ...] profile points (meters)."""
    bm = bmesh.new()
    rings = []
    for r, z in profile_rz:
        if r <= 1e-6:
            v = bm.verts.new((0.0, 0.0, z))
            rings.append([v])
        else:
            ring = []
            for s in range(segments):
                ang = (2.0 * math.pi * s) / segments
                ring.append(bm.verts.new((r * math.cos(ang), r * math.sin(ang), z)))
            rings.append(ring)

    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        if len(r0) == 1 and len(r1) > 1:
            c = r0[0]
            for s in range(segments):
                v1 = r1[s]
                v2 = r1[(s + 1) % segments]
                try:
                    bm.faces.new((c, v2, v1))
                except ValueError:
                    pass
        elif len(r0) > 1 and len(r1) == 1:
            c = r1[0]
            for s in range(segments):
                v1 = r0[s]
                v2 = r0[(s + 1) % segments]
                try:
                    bm.faces.new((v1, v2, c))
                except ValueError:
                    pass
        elif len(r0) > 1 and len(r1) > 1:
            for s in range(segments):
                s_next = (s + 1) % segments
                try:
                    bm.faces.new((r0[s], r0[s_next], r1[s_next], r1[s]))
                except ValueError:
                    pass

    if cap_bottom and len(rings[0]) > 1:
        try:
            bm.faces.new(list(reversed(rings[0])))
        except ValueError:
            pass
    if cap_top and len(rings[-1]) > 1:
        try:
            bm.faces.new(rings[-1])
        except ValueError:
            pass

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    for poly in mesh.polygons:
        poly.use_smooth = True

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def create_ribbed_collar(name, radius_outer, radius_inner, z0, z1, flutes=40, bevel_h=0.0008):
    """Create a finely fluted/knurled luxury collar or cap."""
    bm = bmesh.new()
    steps = flutes * 2
    z_levels = [
        (z0, radius_inner),
        (z0 + bevel_h, radius_outer),
        (z1 - bevel_h, radius_outer),
        (z1, radius_inner),
    ]
    rings = []
    for idx, (z, r_base) in enumerate(z_levels):
        ring = []
        for s in range(steps):
            ang = (2.0 * math.pi * s) / steps
            if idx in (1, 2):
                r = r_base if (s % 2 == 0) else (r_base - 0.00045)
            else:
                r = r_base - 0.0003
            ring.append(bm.verts.new((r * math.cos(ang), r * math.sin(ang), z)))
        rings.append(ring)

    for i in range(len(rings) - 1):
        for s in range(steps):
            sn = (s + 1) % steps
            bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def create_cylindrical_label(name, radius, z_min, z_max, arc_deg=320.0, segments=96):
    """
    Build a thin cylindrical wrap label centered on -Y (front camera view).
    u=0 is left (-X side), u=0.5 is front (-Y), u=1 is right (+X side).
    Outward normal points toward -Y so text is readable and never mirrored.
    """
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    arc_rad = math.radians(arc_deg)
    theta_start = -math.pi / 2.0 - arc_rad / 2.0

    bottom_verts = []
    top_verts = []
    for i in range(segments + 1):
        u = i / segments
        theta = theta_start + u * arc_rad
        x = radius * math.cos(theta)
        y = radius * math.sin(theta)
        bottom_verts.append(bm.verts.new((x, y, z_min)))
        top_verts.append(bm.verts.new((x, y, z_max)))

    for i in range(segments):
        u0 = i / segments
        u1 = (i + 1) / segments
        face = bm.faces.new((bottom_verts[i], bottom_verts[i + 1], top_verts[i + 1], top_verts[i]))
        uvs = [(u0, 0.0), (u1, 0.0), (u1, 1.0), (u0, 1.0)]
        for loop, uv in zip(face.loops, uvs):
            loop[uv_layer].uv = uv

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


# ---------------------------------------------------------------------------
# Materials
# ---------------------------------------------------------------------------

def make_label_material(name, image_path, metallic=0.0, roughness=0.45, clearcoat=0.05):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")

    tex = nt.nodes.new("ShaderNodeTexImage")
    img = bpy.data.images.load(os.path.abspath(image_path), check_existing=True)
    img.pack()
    tex.image = img
    tex.extension = "EXTEND"

    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    set_bsdf(bsdf, "Metallic", metallic)
    set_bsdf(bsdf, "Roughness", roughness)
    set_bsdf(bsdf, "Coat Weight", clearcoat)
    set_bsdf(bsdf, "Coat Roughness", 0.18)

    # Subtle paper micro-grain bump
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 420.0
    noise.inputs["Detail"].default_value = 6.0
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.025 if metallic < 0.1 else 0.01
    bump.inputs["Distance"].default_value = 0.0004
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def make_frosted_glass_mat(name, tint=(0.96, 0.94, 0.90, 1.0), roughness=0.22):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    set_bsdf(bsdf, "Base Color", tint)
    set_bsdf(bsdf, "Transmission Weight", 0.92)
    set_bsdf(bsdf, "IOR", 1.52)
    set_bsdf(bsdf, "Roughness", roughness)
    set_bsdf(bsdf, "Coat Weight", 0.35)
    set_bsdf(bsdf, "Coat Roughness", 0.06)
    return mat


def make_clear_glass_mat(name, tint=(0.98, 0.99, 1.0, 1.0)):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    set_bsdf(bsdf, "Base Color", tint)
    set_bsdf(bsdf, "Transmission Weight", 0.98)
    set_bsdf(bsdf, "IOR", 1.51)
    set_bsdf(bsdf, "Roughness", 0.02)
    return mat


def make_serum_liquid_mat(name):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    set_bsdf(bsdf, "Base Color", (0.94, 0.68, 0.22, 1.0))
    set_bsdf(bsdf, "Transmission Weight", 0.85)
    set_bsdf(bsdf, "IOR", 1.37)
    set_bsdf(bsdf, "Roughness", 0.05)
    return mat


def make_metal_mat(name, color=(0.86, 0.72, 0.44, 1.0), roughness=0.22):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    set_bsdf(bsdf, "Base Color", color)
    set_bsdf(bsdf, "Metallic", 1.0)
    set_bsdf(bsdf, "Roughness", roughness)
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 300.0
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.015
    bump.inputs["Distance"].default_value = 0.0002
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def make_satin_polymer_mat(name, color=(0.05, 0.055, 0.065, 1.0), roughness=0.38, clearcoat=0.12):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    set_bsdf(bsdf, "Base Color", color)
    set_bsdf(bsdf, "Metallic", 0.0)
    set_bsdf(bsdf, "Roughness", roughness)
    set_bsdf(bsdf, "Coat Weight", clearcoat)
    set_bsdf(bsdf, "Coat Roughness", 0.22)
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 600.0
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.02
    bump.inputs["Distance"].default_value = 0.0002
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def make_stone_plinth_mat(name, base_a=(0.82, 0.77, 0.70, 1.0), base_b=(0.70, 0.64, 0.57, 1.0), roughness=0.72):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")

    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 28.0
    noise.inputs["Detail"].default_value = 10.0
    noise.inputs["Roughness"].default_value = 0.65

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.32
    ramp.color_ramp.elements[0].color = base_b
    ramp.color_ramp.elements[1].position = 0.72
    ramp.color_ramp.elements[1].color = base_a

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.14
    bump.inputs["Distance"].default_value = 0.002

    nt.links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    set_bsdf(bsdf, "Roughness", roughness)
    return mat


# ---------------------------------------------------------------------------
# Product Templates (All in real-world meters, sitting cleanly at z = 0)
# ---------------------------------------------------------------------------

def build_serum_bottle(label_path):
    """30 mL Luxury Frosted Glass Serum Dropper Bottle (~112 mm tall, 36 mm dia)."""
    root = bpy.data.objects.new("Product_Root", None)
    bpy.context.collection.objects.link(root)

    # Outer frosted glass silhouette (mm -> m)
    profile_outer = [
        (0.000, 0.0022),  # glass punt center
        (0.009, 0.0020),
        (0.013, 0.0002),
        (0.0155, 0.0000),
        (0.0172, 0.0012),
        (0.0180, 0.0035),
        (0.0180, 0.0620),  # cylindrical label zone
        (0.0175, 0.0665),
        (0.0158, 0.0705),
        (0.0128, 0.0740),
        (0.0098, 0.0762),
        (0.0092, 0.0785),  # bottle neck
        (0.0092, 0.0835),
        (0.0068, 0.0835),
        (0.0068, 0.0750),
    ]
    bottle = create_lathe_mesh("Serum_Glass_Bottle", profile_outer, segments=96, cap_bottom=False, cap_top=False)
    bottle.data.materials.append(make_frosted_glass_mat("FrostedGlass", tint=(0.97, 0.95, 0.91, 1.0), roughness=0.20))
    bottle.parent = root

    # Golden serum liquid inside
    profile_liquid = [
        (0.000, 0.0055),
        (0.0148, 0.0055),
        (0.0152, 0.0075),
        (0.0152, 0.0560),
        (0.0145, 0.0552),
        (0.0080, 0.0545),
        (0.000, 0.0543),
    ]
    liquid = create_lathe_mesh("Serum_Liquid", profile_liquid, segments=72, cap_bottom=False, cap_top=False)
    liquid.data.materials.append(make_serum_liquid_mat("GoldenSerum"))
    liquid.parent = root

    # Internal glass pipette tube
    profile_pipette = [
        (0.0012, 0.010),
        (0.0024, 0.016),
        (0.0026, 0.078),
        (0.0018, 0.078),
        (0.0016, 0.016),
        (0.0007, 0.010),
    ]
    pipette = create_lathe_mesh("Glass_Pipette", profile_pipette, segments=48, cap_bottom=True, cap_top=True)
    pipette.data.materials.append(make_clear_glass_mat("ClearPipetteGlass"))
    pipette.parent = root

    # Ribbed brushed champagne-gold collar
    collar = create_ribbed_collar("Gold_Collar", radius_outer=0.0114, radius_inner=0.0105, z0=0.0758, z1=0.0915, flutes=48, bevel_h=0.0012)
    collar.data.materials.append(make_metal_mat("ChampagneGold", color=(0.86, 0.71, 0.43, 1.0), roughness=0.20))
    collar.parent = root

    # Smooth gold top ring transition
    ring_profile = [
        (0.0106, 0.0912),
        (0.0106, 0.0932),
        (0.0094, 0.0942),
        (0.0068, 0.0942),
    ]
    top_ring = create_lathe_mesh("Gold_Top_Ring", ring_profile, segments=72, cap_bottom=True, cap_top=True)
    top_ring.data.materials.append(make_metal_mat("ChampagneGoldRing", color=(0.88, 0.74, 0.46, 1.0), roughness=0.16))
    top_ring.parent = root

    # Matte soft-touch ivory silicone dropper bulb
    bulb_profile = [
        (0.0068, 0.0935),
        (0.0074, 0.0975),
        (0.0079, 0.1040),
        (0.0076, 0.1095),
        (0.0062, 0.1135),
        (0.0036, 0.1156),
        (0.0000, 0.1162),
    ]
    bulb = create_lathe_mesh("Dropper_Bulb", bulb_profile, segments=72, cap_bottom=True, cap_top=False)
    bulb.data.materials.append(make_satin_polymer_mat("IvorySilicone", color=(0.94, 0.92, 0.88, 1.0), roughness=0.46, clearcoat=0.05))
    bulb.parent = root

    # Wrap-around luxury cotton paper label
    label = create_cylindrical_label("Product_Label", radius=0.01818, z_min=0.0085, z_max=0.0585, arc_deg=325.0, segments=96)
    label.data.materials.append(make_label_material("LabelMat", label_path, metallic=0.0, roughness=0.52, clearcoat=0.03))
    label.parent = root

    return root, {
        "height": 0.116,
        "radius": 0.018,
        "target_z": 0.056,
        "detail_z": 0.088,
        "theme": "warm_luxury",
    }


def build_supplement_jar(label_path):
    """60-Cap Matte Obsidian Supplement Bottle (~108 mm tall, 54 mm dia)."""
    root = bpy.data.objects.new("Product_Root", None)
    bpy.context.collection.objects.link(root)

    profile_jar = [
        (0.000, 0.0015),
        (0.022, 0.0012),
        (0.025, 0.0000),
        (0.0268, 0.0018),
        (0.0274, 0.0050),
        (0.0274, 0.0110),
        (0.0271, 0.0120),  # subtle label recess bottom
        (0.0271, 0.0735),  # label zone
        (0.0274, 0.0745),  # label recess top
        (0.0274, 0.0790),
        (0.0265, 0.0835),
        (0.0238, 0.0875),
        (0.0212, 0.0895),
        (0.0212, 0.0950),
        (0.000, 0.0950),
    ]
    jar = create_lathe_mesh("Supplement_Bottle", profile_jar, segments=96, cap_bottom=False, cap_top=False)
    jar.data.materials.append(make_satin_polymer_mat("ObsidianHDPE", color=(0.035, 0.038, 0.045, 1.0), roughness=0.36, clearcoat=0.14))
    jar.parent = root

    # Brushed titanium knurled cap
    cap_collar = create_ribbed_collar("Cap_Knurl", radius_outer=0.0246, radius_inner=0.0238, z0=0.0890, z1=0.1060, flutes=64, bevel_h=0.0016)
    cap_collar.data.materials.append(make_metal_mat("BrushedTitanium", color=(0.24, 0.26, 0.30, 1.0), roughness=0.28))
    cap_collar.parent = root

    # Subtle lime accent trim ring under cap
    accent_ring = create_lathe_mesh(
        "Accent_Ring",
        [(0.0213, 0.0875), (0.0232, 0.0875), (0.0232, 0.0892), (0.0213, 0.0892)],
        segments=72,
    )
    accent_ring.data.materials.append(make_satin_polymer_mat("LimeAccent", color=(0.68, 0.92, 0.14, 1.0), roughness=0.25, clearcoat=0.3))
    accent_ring.parent = root

    # Matte clinical label
    label = create_cylindrical_label("Product_Label", radius=0.02732, z_min=0.0130, z_max=0.0725, arc_deg=345.0, segments=96)
    label.data.materials.append(make_label_material("LabelMat", label_path, metallic=0.04, roughness=0.38, clearcoat=0.08))
    label.parent = root

    return root, {
        "height": 0.108,
        "radius": 0.0275,
        "target_z": 0.052,
        "detail_z": 0.082,
        "theme": "dark_editorial",
    }


def build_beverage_can(label_path):
    """330 mL Sleek Craft Beverage Aluminum Can (~146 mm tall, 58 mm dia) + Pull Tab + Droplets."""
    root = bpy.data.objects.new("Product_Root", None)
    bpy.context.collection.objects.link(root)

    # Authentic sleek aluminum can body profile
    profile_can = [
        (0.000, 0.0075),   # concave bottom dome
        (0.016, 0.0055),
        (0.0215, 0.0008),
        (0.0226, 0.0000),  # standing chime
        (0.0238, 0.0008),
        (0.0265, 0.0052),
        (0.0286, 0.0110),
        (0.0290, 0.0155),
        (0.0290, 0.1255),  # main cylindrical label zone
        (0.0286, 0.1295),
        (0.0268, 0.1355),  # necked-in shoulder
        (0.0252, 0.1408),
        (0.0256, 0.1432),
        (0.0263, 0.1450),  # double-seam outer lip
        (0.0254, 0.1462),
        (0.0243, 0.1455),  # inner lip down into lid recess
        (0.0239, 0.1422),
        (0.0218, 0.1415),
        (0.0190, 0.1422),
        (0.000, 0.1424),   # top lid center
    ]
    can = create_lathe_mesh("Aluminum_Can_Body", profile_can, segments=96, cap_bottom=False, cap_top=False)
    alu_mat = make_metal_mat("BrushedAluminum", color=(0.87, 0.88, 0.90, 1.0), roughness=0.20)
    can.data.materials.append(alu_mat)
    can.parent = root

    # Rivet & sculpted stay-on pull tab on top lid (z = 0.1424)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.0022, depth=0.0014, location=(0.0, 0.0, 0.1431))
    rivet = bpy.context.active_object
    rivet.name = "Can_Rivet"
    rivet.data.materials.append(alu_mat)
    rivet.parent = root

    # Pull-tab ring body
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, -0.0045, 0.1438))
    tab = bpy.context.active_object
    tab.name = "Can_PullTab"
    tab.scale = (0.0135, 0.0230, 0.0011)
    bpy.ops.object.transform_apply(scale=True)
    bev = tab.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.0038
    bev.segments = 4
    bev.affect = "EDGES"
    tab.data.materials.append(make_metal_mat("PullTabAlu", color=(0.82, 0.84, 0.87, 1.0), roughness=0.18))
    tab.parent = root

    # Wrap-around printed aluminum label sleeve (metallic sheen!)
    label = create_cylindrical_label("Product_Label", radius=0.02916, z_min=0.0160, z_max=0.1250, arc_deg=358.0, segments=96)
    label.data.materials.append(make_label_material("CanLabelMat", label_path, metallic=0.18, roughness=0.28, clearcoat=0.18))
    label.parent = root

    # Subtle chilled condensation droplets (merged into one mesh for crisp performance)
    rng = random.Random(42)
    bm = bmesh.new()
    for _ in range(110):
        # Concentrate droplets on the front & sides visible to camera
        theta = rng.uniform(-math.pi * 0.92, -math.pi * 0.08)
        z = rng.uniform(0.022, 0.122)
        r_drop = rng.uniform(0.00055, 0.00155)
        x = (0.02916 + r_drop * 0.25) * math.cos(theta)
        y = (0.02916 + r_drop * 0.25) * math.sin(theta)
        ret = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r_drop)
        # Flatten slightly against the can wall
        for v in ret["verts"]:
            v.co.z *= rng.uniform(1.05, 1.45)
            v.co += Vector((x, y, z))
    drop_mesh = bpy.data.meshes.new("Condensation_Droplets")
    bm.to_mesh(drop_mesh)
    bm.free()
    for p in drop_mesh.polygons:
        p.use_smooth = True
    drops = bpy.data.objects.new("Condensation_Droplets", drop_mesh)
    bpy.context.collection.objects.link(drops)
    water_mat = make_clear_glass_mat("WaterDroplets", tint=(0.99, 0.995, 1.0, 1.0))
    set_bsdf(water_mat.node_tree.nodes.get("Principled BSDF"), "IOR", 1.333)
    drops.data.materials.append(water_mat)
    drops.parent = root

    return root, {
        "height": 0.146,
        "radius": 0.029,
        "target_z": 0.072,
        "detail_z": 0.126,
        "theme": "sunlit_citrus",
    }


# ---------------------------------------------------------------------------
# Studio Stage, Plinth & Lighting
# ---------------------------------------------------------------------------

def build_studio_environment(theme="warm_luxury", white_mode=False):
    stage_objs = []

    # World ambient (subtle studio fill — realistic at 0.3m product scale)
    world = bpy.data.worlds.new("StudioWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if white_mode:
        bg.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)
        bg.inputs["Strength"].default_value = 0.30
    elif theme == "dark_editorial":
        bg.inputs["Color"].default_value = (0.025, 0.030, 0.040, 1.0)
        bg.inputs["Strength"].default_value = 0.08
    elif theme == "sunlit_citrus":
        bg.inputs["Color"].default_value = (0.85, 0.62, 0.45, 1.0)
        bg.inputs["Strength"].default_value = 0.12
    else:  # warm_luxury
        bg.inputs["Color"].default_value = (0.68, 0.58, 0.48, 1.0)
        bg.inputs["Strength"].default_value = 0.12

    # Seamless curved cyclorama backdrop
    bm = bmesh.new()
    width = 1.6
    y_front = -0.55
    y_curve_start = 0.18
    curve_r = 0.35
    z_top = 0.95
    pts_yz = [(y_front, 0.0), (y_curve_start, 0.0)]
    for i in range(1, 13):
        a = -math.pi / 2.0 + (math.pi / 2.0) * (i / 12.0)
        pts_yz.append((y_curve_start + curve_r * math.cos(a), curve_r + curve_r * math.sin(a)))
    pts_yz.append((y_curve_start + curve_r, z_top))

    prev_l = prev_r = None
    for y, z in pts_yz:
        vl = bm.verts.new((-width / 2, y, z))
        vr = bm.verts.new((width / 2, y, z))
        if prev_l is not None:
            bm.faces.new((prev_l, prev_r, vr, vl))
        prev_l, prev_r = vl, vr
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    cyc_mesh = bpy.data.meshes.new("Studio_Cyclorama")
    bm.to_mesh(cyc_mesh)
    bm.free()
    for p in cyc_mesh.polygons:
        p.use_smooth = True
    cyc = bpy.data.objects.new("Studio_Cyclorama", cyc_mesh)
    bpy.context.collection.objects.link(cyc)

    if white_mode:
        cyc_mat = make_satin_polymer_mat("PureWhiteFloor", color=(0.98, 0.98, 0.98, 1.0), roughness=0.85, clearcoat=0.0)
        cyc.data.materials.append(cyc_mat)
        if hasattr(cyc, "is_shadow_catcher"):
            # Keep clean white floor with soft contact shadow
            pass
        stage_objs.append(cyc)
    else:
        if theme == "dark_editorial":
            cyc_col = (0.018, 0.022, 0.030, 1.0)
            plinth_a = (0.06, 0.068, 0.085, 1.0)
            plinth_b = (0.028, 0.032, 0.042, 1.0)
        elif theme == "sunlit_citrus":
            cyc_col = (0.76, 0.52, 0.38, 1.0)
            plinth_a = (0.78, 0.60, 0.46, 1.0)
            plinth_b = (0.62, 0.44, 0.32, 1.0)
        else:
            cyc_col = (0.52, 0.44, 0.36, 1.0)
            plinth_a = (0.66, 0.58, 0.49, 1.0)
            plinth_b = (0.50, 0.42, 0.34, 1.0)

        cyc.data.materials.append(make_satin_polymer_mat("StudioCycMat", color=cyc_col, roughness=0.88, clearcoat=0.0))
        stage_objs.append(cyc)

        # Architectural beveled stone plinth (top surface sits at z = 0.0!)
        bpy.ops.mesh.primitive_cylinder_add(vertices=72, radius=0.056, depth=0.022, location=(0.0, 0.0, -0.011))
        plinth = bpy.context.active_object
        plinth.name = "Editorial_Plinth"
        bev = plinth.modifiers.new("Bevel", "BEVEL")
        bev.width = 0.0018
        bev.segments = 4
        plinth.data.materials.append(make_stone_plinth_mat("PlinthStone", plinth_a, plinth_b, roughness=0.72))
        stage_objs.append(plinth)

        # Secondary low architectural step behind for depth
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.052, 0.065, -0.006))
        step = bpy.context.active_object
        step.name = "Accent_Block"
        step.scale = (0.095, 0.070, 0.032)
        step.rotation_euler = (0.0, 0.0, math.radians(-18))
        bpy.ops.object.transform_apply(scale=True)
        bev2 = step.modifiers.new("Bevel", "BEVEL")
        bev2.width = 0.0015
        bev2.segments = 3
        step.data.materials.append(make_stone_plinth_mat("StepStone", plinth_b, plinth_a, roughness=0.78))
        stage_objs.append(step)

        # Lower cyclorama floor slightly below plinth base (-0.022)
        cyc.location.z = -0.022

    # 3-Point + Specular Strip Studio Softbox Rig
    def add_area_light(name, loc, target, energy, size_x, size_y, color=(1.0, 1.0, 1.0)):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.shape = "RECTANGLE"
        ldata.size = size_x
        ldata.size_y = size_y
        ldata.color = color
        lobj = bpy.data.objects.new(name=name, object_data=ldata)
        bpy.context.collection.objects.link(lobj)
        lobj.location = Vector(loc)
        direction = Vector(target) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        stage_objs.append(lobj)
        return lobj

    t = (0.0, 0.0, 0.06)
    if white_mode:
        add_area_light("Key_Softbox", (-0.34, -0.36, 0.28), t, 4.2, 0.35, 0.45, (1.0, 0.99, 0.98))
        add_area_light("Fill_Softbox", (0.38, -0.30, 0.22), t, 2.8, 0.42, 0.45, (0.98, 0.99, 1.0))
        add_area_light("Back_Floor_Wash", (0.0, 0.28, 0.34), (0.0, 0.08, 0.02), 5.5, 0.70, 0.40, (1.0, 1.0, 1.0))
    elif theme == "dark_editorial":
        add_area_light("Key_Strip", (-0.30, -0.34, 0.22), t, 3.6, 0.14, 0.46, (0.98, 0.99, 1.0))
        add_area_light("Rim_Lime_Cool", (0.30, 0.24, 0.20), t, 4.8, 0.14, 0.42, (0.84, 0.98, 0.76))
        add_area_light("Front_Soft_Fill", (0.22, -0.42, 0.12), t, 1.1, 0.28, 0.30, (0.94, 0.96, 1.0))
        add_area_light("Top_Halo", (0.0, 0.05, 0.40), t, 1.6, 0.25, 0.12, (1.0, 1.0, 1.0))
    elif theme == "sunlit_citrus":
        add_area_light("Sun_Key", (-0.34, -0.30, 0.30), t, 4.4, 0.18, 0.34, (1.0, 0.94, 0.84))
        add_area_light("Cool_Sky_Fill", (0.38, -0.26, 0.18), t, 1.4, 0.36, 0.40, (0.88, 0.94, 1.0))
        add_area_light("Warm_Rim", (0.24, 0.28, 0.24), t, 3.2, 0.20, 0.38, (1.0, 0.85, 0.65))
    else:  # warm_luxury
        add_area_light("Key_Softbox", (-0.32, -0.32, 0.26), t, 3.8, 0.20, 0.44, (1.0, 0.96, 0.90))
        add_area_light("Glass_Backlight", (0.05, 0.28, 0.12), (0.0, 0.0, 0.05), 3.4, 0.16, 0.22, (1.0, 0.88, 0.66))
        add_area_light("Fill_Softbox", (0.36, -0.28, 0.18), t, 1.3, 0.34, 0.38, (0.94, 0.96, 1.0))
        add_area_light("Top_Highlight", (-0.05, -0.02, 0.42), t, 1.2, 0.24, 0.14, (1.0, 0.98, 0.94))

    return stage_objs


def create_camera(name, loc, target, lens_mm=85.0, fstop=4.0, use_dof=True):
    cdata = bpy.data.cameras.new(name)
    cdata.lens = lens_mm
    cdata.sensor_width = 36.0
    if use_dof:
        cdata.dof.use_dof = True
        cdata.dof.focus_distance = (Vector(target) - Vector(loc)).length
        cdata.dof.aperture_fstop = fstop
    cam = bpy.data.objects.new(name, cdata)
    bpy.context.collection.objects.link(cam)
    cam.location = Vector(loc)
    direction = Vector(target) - Vector(loc)
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = cam
    return cam


def export_product_glb(product_root, glb_path):
    """Export only the product hierarchy (no studio plinth/lights) as a clean Three.js GLB."""
    bpy.ops.object.select_all(action="DESELECT")
    product_root.select_set(True)
    for child in product_root.children_recursive:
        child.select_set(True)
    bpy.context.view_layer.objects.active = product_root

    os.makedirs(os.path.dirname(os.path.abspath(glb_path)), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=os.path.abspath(glb_path),
        export_format="GLB",
        use_selection=True,
        export_image_format="AUTO",
        export_materials="EXPORT",
        export_apply=True,
    )
    print(f"[LumaPack] Exported GLB -> {glb_path}")


# ---------------------------------------------------------------------------
# Main Pipeline Execution
# ---------------------------------------------------------------------------

def main():
    args = parse_args()
    clear_scene()
    configure_cycles_optix(samples=args.samples, res_x=args.res, res_y=args.res)

    out_root = os.path.abspath(args.out)
    renders_dir = os.path.join(out_root, "renders")
    models_dir = os.path.join(out_root, "models")
    videos_dir = os.path.join(out_root, "videos")
    for d in (renders_dir, models_dir, videos_dir):
        os.makedirs(d, exist_ok=True)

    # 1. Build parametric product
    builders = {
        "serum_bottle": build_serum_bottle,
        "supplement_jar": build_supplement_jar,
        "beverage_can": build_beverage_can,
    }
    product_root, meta = builders[args.template](args.label)

    # 2. Export GLB right away (clean product only, centered on origin)
    if args.export_glb:
        glb_path = os.path.join(models_dir, f"{args.name}.glb")
        export_product_glb(product_root, glb_path)

    # 3. Build editorial studio stage
    stage_objs = build_studio_environment(theme=meta["theme"], white_mode=False)

    # Frame camera elegantly based on product height (razor-sharp label focus)
    dist = meta["height"] * 3.30
    az = math.radians(-10.0)
    el = math.radians(8.0)
    cam_loc = (
        dist * math.cos(el) * math.sin(az),
        -dist * math.cos(el) * math.cos(az),
        meta["target_z"] + dist * math.sin(el),
    )
    hero_cam = create_camera("Hero_Camera", cam_loc, (0.0, 0.0, meta["target_z"]), lens_mm=85.0, fstop=11.0, use_dof=False)

    # Save .blend if requested
    if args.save_blend:
        blend_path = os.path.join(renders_dir, f"{args.name}.blend")
        bpy.ops.file.pack_all()
        bpy.ops.wm.save_as_mainfile(filepath=blend_path)
        print(f"[LumaPack] Saved studio scene -> {blend_path}")

    # 4. Render Editorial Hero Shot
    hero_path = os.path.join(renders_dir, f"{args.name}_hero.png")
    bpy.context.scene.render.filepath = hero_path
    bpy.ops.render.render(write_still=True)
    print(f"[LumaPack] Rendered Hero -> {hero_path}")

    # 5. Optional Macro Detail Shot (focused cleanly on front rim/collar)
    if args.detail_shot:
        d_dist = meta["height"] * 1.65
        d_az = math.radians(18.0)
        d_el = math.radians(15.0)
        detail_loc = (
            d_dist * math.cos(d_el) * math.sin(d_az),
            -d_dist * math.cos(d_el) * math.cos(d_az),
            meta["detail_z"] + d_dist * math.sin(d_el) * 0.65,
        )
        focus_pt = (0.0, -meta["radius"] * 0.85, meta["detail_z"] - 0.008)
        detail_cam = create_camera("Detail_Camera", detail_loc, (0.0, 0.0, meta["detail_z"] - 0.008), lens_mm=95.0, fstop=5.6, use_dof=True)
        detail_cam.data.dof.focus_distance = (Vector(focus_pt) - Vector(detail_loc)).length
        detail_path = os.path.join(renders_dir, f"{args.name}_detail.png")
        bpy.context.scene.render.filepath = detail_path
        bpy.ops.render.render(write_still=True)
        print(f"[LumaPack] Rendered Detail -> {detail_path}")

    # 6. Optional 360-degree Turntable MP4 Video (uses RTX 5090 OptiX!)
    if args.turntable:
        scene = bpy.context.scene
        scene.camera = hero_cam
        scene.render.resolution_x = 1080
        scene.render.resolution_y = 1080
        scene.cycles.samples = 48
        scene.frame_start = 1
        scene.frame_end = args.turntable_frames
        scene.render.fps = 24

        product_root.rotation_euler = (0.0, 0.0, 0.0)
        product_root.keyframe_insert(data_path="rotation_euler", frame=1)
        product_root.rotation_euler = (0.0, 0.0, math.tau)
        product_root.keyframe_insert(data_path="rotation_euler", frame=args.turntable_frames + 1)

        if hasattr(scene.render.image_settings, "media_type"):
            scene.render.image_settings.media_type = "VIDEO"
        scene.render.image_settings.file_format = "FFMPEG"
        scene.render.ffmpeg.format = "MPEG4"
        scene.render.ffmpeg.codec = "H264"
        scene.render.ffmpeg.constant_rate_factor = "HIGH"
        scene.render.ffmpeg.ffmpeg_preset = "GOOD"

        mp4_path = os.path.join(videos_dir, f"{args.name}_360.mp4")
        scene.render.filepath = mp4_path
        bpy.ops.render.render(animation=True)
        print(f"[LumaPack] Rendered 360 Turntable -> {mp4_path}")

        # Reset for subsequent PNG renders
        product_root.animation_data_clear()
        product_root.rotation_euler = (0.0, 0.0, 0.0)
        if hasattr(scene.render.image_settings, "media_type"):
            scene.render.image_settings.media_type = "IMAGE"
        scene.render.image_settings.file_format = "PNG"
        scene.render.resolution_x = args.res
        scene.render.resolution_y = args.res
        scene.cycles.samples = args.samples

    # 7. Optional Pure-White Amazon FBA Packshot
    if args.white_shot:
        for obj in stage_objs:
            bpy.data.objects.remove(obj, do_unlink=True)
        build_studio_environment(theme="clean_white", white_mode=True)
        white_loc = (0.0, -dist * 0.96, meta["target_z"] + 0.006)
        create_camera("Amazon_White_Camera", white_loc, (0.0, 0.0, meta["target_z"]), lens_mm=95.0, fstop=11.0, use_dof=False)
        bpy.context.scene.view_settings.exposure = 0.05
        white_path = os.path.join(renders_dir, f"{args.name}_amazon_white.png")
        bpy.context.scene.render.filepath = white_path
        bpy.ops.render.render(write_still=True)
        print(f"[LumaPack] Rendered Amazon White -> {white_path}")


if __name__ == "__main__":
    main()

"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RotateCw, Sun, Moon, Sparkles, Maximize2 } from "lucide-react";

export interface ModelOption {
  id: string;
  label: string;
  subtitle: string;
  glbUrl: string;
  defaultMood: MoodId;
}

export type MoodId = "warm" | "dark" | "white";

const MODELS: ModelOption[] = [
  {
    id: "serum",
    label: "Aura Serum",
    subtitle: "30mL Frosted Glass Dropper",
    glbUrl: "/assets/models/aura_serum.glb",
    defaultMood: "warm",
  },
  {
    id: "supplement",
    label: "Kinetic Labs",
    subtitle: "60-Cap Matte Nootropic Jar",
    glbUrl: "/assets/models/kinetic_nootropic.glb",
    defaultMood: "dark",
  },
  {
    id: "can",
    label: "Solis Tonic",
    subtitle: "330mL Chilled Beverage Can",
    glbUrl: "/assets/models/solis_yuzu_can.glb",
    defaultMood: "warm",
  },
];

const MOOD_STYLES: Record<
  MoodId,
  { bg: string; hex: number; keyIntensity: number; rimColor: number; label: string }
> = {
  warm: {
    bg: "radial-gradient(circle at 50% 35%, #2a241d 0%, #111013 75%)",
    hex: 0x161414,
    keyIntensity: 2.3,
    rimColor: 0xffd7a3,
    label: "Warm Studio",
  },
  dark: {
    bg: "radial-gradient(circle at 50% 35%, #19202c 0%, #090a0d 80%)",
    hex: 0x090a0d,
    keyIntensity: 2.0,
    rimColor: 0xb8f27c,
    label: "Dark Editorial",
  },
  white: {
    bg: "radial-gradient(circle at 50% 40%, #ffffff 0%, #eceef2 85%)",
    hex: 0xf4f5f7,
    keyIntensity: 2.6,
    rimColor: 0xffffff,
    label: "Amazon White",
  },
};

export default function Interactive3DStage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedId, setSelectedId] = useState<string>("serum");
  const [mood, setMood] = useState<MoodId>("warm");
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const controlsRef = useRef<OrbitControls | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);

  const currentModel = MODELS.find((m) => m.id === selectedId) || MODELS[0];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / container.clientHeight,
      0.01,
      20
    );
    camera.position.set(0.08, 0.14, 0.34);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 2.3);
    keyLight.position.set(-1.5, 2.2, 2.0);
    scene.add(keyLight);
    keyLightRef.current = keyLight;

    const rimLight = new THREE.DirectionalLight(0xffd7a3, 1.4);
    rimLight.position.set(1.8, 1.6, -1.8);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    const fillLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(fillLight);

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 0.14;
    controls.maxDistance = 0.65;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.8;
    controlsRef.current = controls;

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    const observer = new ResizeObserver(handleResize);
    observer.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      controls.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  // Load selected GLB model
  useEffect(() => {
    const group = modelGroupRef.current;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!group || !camera || !controls) return;

    setLoading(true);
    setError(null);

    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
    }

    const loader = new GLTFLoader();
    let cancelled = false;

    loader.load(
      currentModel.glbUrl,
      (gltf) => {
        if (cancelled) return;
        const root = gltf.scene;

        // Normalize center & scale cleanly to fit stage
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 0.12;
        const targetHeight = 0.14;
        const scale = targetHeight / maxDim;
        root.scale.setScalar(scale);
        root.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        // Rotate front (-Y in Blender -> +Z in glTF) so label faces viewer cleanly
        group.add(root);

        camera.position.set(-0.08, 0.055, 0.30);
        controls.target.set(0, 0, 0);
        controls.update();
        setLoading(false);
      },
      undefined,
      (err) => {
        if (cancelled) return;
        console.error("GLB load error:", err);
        setError("3D preview loading failed — refresh or try another model.");
        setLoading(false);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [currentModel.glbUrl]);

  // Update mood lighting
  useEffect(() => {
    const cfg = MOOD_STYLES[mood];
    if (keyLightRef.current) keyLightRef.current.intensity = cfg.keyIntensity;
    if (rimLightRef.current) rimLightRef.current.color.setHex(cfg.rimColor);
  }, [mood]);

  // Update autoRotate
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  const resetView = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(-0.08, 0.055, 0.30);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-medium tracking-wide text-ivory">
            Interactive Shopify .GLB Preview
          </span>
          <span className="hidden text-white/40 sm:inline">
            · Drag to orbit · Scroll to zoom
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {(["warm", "dark", "white"] as MoodId[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMood(m)}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
                mood === m
                  ? "bg-champagne text-obsidian font-semibold"
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
              title={MOOD_STYLES[m].label}
            >
              {m === "warm" && <Sparkles className="h-3 w-3" />}
              {m === "dark" && <Moon className="h-3 w-3" />}
              {m === "white" && <Sun className="h-3 w-3" />}
              <span className="hidden sm:inline">{MOOD_STYLES[m].label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`rounded-full p-1.5 transition ${
              autoRotate
                ? "bg-white/15 text-champagne"
                : "bg-white/5 text-white/50 hover:text-white"
            }`}
            title="Toggle Auto-Spin"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={resetView}
            className="rounded-full bg-white/5 p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
            title="Reset Camera"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* WebGL Canvas */}
      <div
        className="relative h-[420px] w-full cursor-grab active:cursor-grabbing sm:h-[480px]"
        style={{ background: MOOD_STYLES[mood].bg }}
      >
        <div ref={containerRef} className="h-full w-full" />

        {loading && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25 backdrop-blur-xs">
            <div className="rounded-full border border-white/15 bg-obsidian/80 px-4 py-2 text-xs text-champagne">
              Loading 3D product asset…
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-rose-300">
            {error}
          </div>
        )}

        <div
          className={`pointer-events-none absolute bottom-3 left-4 rounded-lg px-3 py-1.5 text-xs backdrop-blur-md ${
            mood === "white"
              ? "bg-black/5 text-neutral-800 border border-black/10"
              : "bg-black/45 text-white/80 border border-white/10"
          }`}
        >
          <span className="font-semibold">{currentModel.label}</span>
          <span className="mx-1.5 opacity-40">|</span>
          <span className="opacity-80">{currentModel.subtitle}</span>
        </div>
      </div>

      {/* Product Selector Pills */}
      <div className="grid grid-cols-3 gap-2 border-t border-white/10 bg-obsidian/60 p-3">
        {MODELS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setSelectedId(m.id);
              setMood(m.defaultMood);
            }}
            className={`rounded-xl border px-3 py-2.5 text-left transition ${
              selectedId === m.id
                ? "border-champagne/70 bg-champagne/10 text-ivory"
                : "border-white/5 bg-white/[0.03] text-white/65 hover:border-white/15 hover:text-ivory"
            }`}
          >
            <div className="text-xs font-semibold sm:text-sm">{m.label}</div>
            <div className="mt-0.5 truncate text-[11px] opacity-65">
              {m.subtitle}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

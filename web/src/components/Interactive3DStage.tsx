"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface ModelOption {
  id: string;
  index: string;
  label: string;
  spec: string;
  glbUrl: string;
  defaultBackdrop: BackdropId;
}

export type BackdropId = "gallery" | "charcoal" | "white";

const MODELS: ModelOption[] = [
  {
    id: "serum",
    index: "01",
    label: "Aura Botanicals",
    spec: "30mL Frosted Glass",
    glbUrl: "/assets/models/aura_serum.glb",
    defaultBackdrop: "gallery",
  },
  {
    id: "supplement",
    index: "02",
    label: "Kinetic Labs",
    spec: "60-Cap Matte Jar",
    glbUrl: "/assets/models/kinetic_nootropic.glb",
    defaultBackdrop: "charcoal",
  },
  {
    id: "can",
    index: "03",
    label: "Solis Tonic",
    spec: "330mL Sleek Can",
    glbUrl: "/assets/models/solis_yuzu_can.glb",
    defaultBackdrop: "gallery",
  },
];

const BACKDROPS: Record<
  BackdropId,
  { bg: string; keyIntensity: number; rimColor: number; label: string; isDark: boolean }
> = {
  gallery: {
    bg: "#EAE5DC",
    keyIntensity: 2.4,
    rimColor: 0xffe4c4,
    label: "Stone",
    isDark: false,
  },
  white: {
    bg: "#FBFBFB",
    keyIntensity: 2.6,
    rimColor: 0xffffff,
    label: "White",
    isDark: false,
  },
  charcoal: {
    bg: "#1B1C1E",
    keyIntensity: 2.1,
    rimColor: 0xd9e8c5,
    label: "Dark",
    isDark: true,
  },
};

export default function Interactive3DStage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedId, setSelectedId] = useState<string>("serum");
  const [backdrop, setBackdrop] = useState<BackdropId>("gallery");
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const controlsRef = useRef<OrbitControls | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);

  const currentModel = MODELS.find((m) => m.id === selectedId) || MODELS[0];
  const currentBg = BACKDROPS[backdrop];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / container.clientHeight,
      0.01,
      20
    );
    camera.position.set(-0.07, 0.05, 0.31);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xfff9f0, 2.4);
    keyLight.position.set(-1.5, 2.2, 2.0);
    scene.add(keyLight);
    keyLightRef.current = keyLight;

    const rimLight = new THREE.DirectionalLight(0xffe4c4, 1.3);
    rimLight.position.set(1.8, 1.6, -1.8);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    const fillLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(fillLight);

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 0.16;
    controls.maxDistance = 0.62;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.2;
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

  useEffect(() => {
    const group = modelGroupRef.current;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!group || !camera || !controls) return;

    setLoading(true);
    setError(null);

    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }

    const loader = new GLTFLoader();
    let cancelled = false;

    loader.load(
      currentModel.glbUrl,
      (gltf) => {
        if (cancelled) return;
        const root = gltf.scene;

        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 0.12;
        const scale = 0.135 / maxDim;
        root.scale.setScalar(scale);
        root.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        group.add(root);
        camera.position.set(-0.07, 0.05, 0.31);
        controls.target.set(0, 0, 0);
        controls.update();
        setLoading(false);
      },
      undefined,
      () => {
        if (cancelled) return;
        setError("Could not load 3D object.");
        setLoading(false);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [currentModel.glbUrl]);

  useEffect(() => {
    const cfg = BACKDROPS[backdrop];
    if (keyLightRef.current) keyLightRef.current.intensity = cfg.keyIntensity;
    if (rimLightRef.current) rimLightRef.current.color.setHex(cfg.rimColor);
  }, [backdrop]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  return (
    <div className="border border-line bg-stone">
      {/* Minimal architectural stage */}
      <div
        className="relative h-[430px] w-full cursor-grab transition-colors duration-300 active:cursor-grabbing sm:h-[520px]"
        style={{ backgroundColor: currentBg.bg }}
      >
        <div ref={containerRef} className="h-full w-full" />

        {/* Subtle top-left object label */}
        <div
          className={`pointer-events-none absolute left-5 top-4 text-[11px] uppercase tracking-[0.14em] ${
            currentBg.isDark ? "text-white/60" : "text-muted"
          }`}
        >
          Live 3D Object · Drag to rotate
        </div>

        {/* Minimal text-link lighting controls */}
        <div className="absolute right-5 top-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.12em]">
          {(["gallery", "white", "charcoal"] as BackdropId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setBackdrop(id)}
              className={`border-b pb-0.5 transition ${
                backdrop === id
                  ? currentBg.isDark
                    ? "border-white text-white"
                    : "border-ink text-ink"
                  : currentBg.isDark
                  ? "border-transparent text-white/45 hover:text-white/80"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {BACKDROPS[id].label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`ml-1 border-b border-transparent pb-0.5 transition ${
              currentBg.isDark
                ? "text-white/45 hover:text-white/80"
                : "text-muted hover:text-ink"
            }`}
          >
            {autoRotate ? "Pause" : "Spin"}
          </button>
        </div>

        {loading && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span
              className={`text-xs uppercase tracking-[0.16em] ${
                currentBg.isDark ? "text-white/60" : "text-muted"
              }`}
            >
              Loading model…
            </span>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-xs text-red-700">
            {error}
          </div>
        )}
      </div>

      {/* Clean 3-column index strip */}
      <div className="grid grid-cols-3 divide-x divide-line border-t border-line bg-paper">
        {MODELS.map((m) => {
          const active = selectedId === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setSelectedId(m.id);
                setBackdrop(m.defaultBackdrop);
              }}
              className={`px-4 py-3.5 text-left transition ${
                active ? "bg-stone/70" : "hover:bg-stone/35"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] text-muted">
                <span>{m.index}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
              </div>
              <div className="mt-1 text-xs font-medium text-ink sm:text-sm">
                {m.label}
              </div>
              <div className="truncate text-[11px] text-muted">{m.spec}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

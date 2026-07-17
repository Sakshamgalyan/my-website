"use client";

import { Canvas, useFrame, type RootState } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Icosahedron, PerformanceMonitor, AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import type { Mesh } from "three";

function FloatingKnot({ color = "#7c5cff", speed = 1 }: { color?: string; speed?: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((state: RootState) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
  });
  return (
    <mesh ref={ref} position={[0, 0, 0]} scale={1.4}>
      <torusKnotGeometry args={[1, 0.32, 220, 32]} />
      <MeshDistortMaterial
        color={color}
        distort={speed === 0 ? 0 : 0.35}
        speed={1.6 * speed}
        roughness={0.15}
        metalness={0.6}
      />
    </mesh>
  );
}

export default function Scene3D({ theme = "light" }: { theme?: "light" | "dark" }) {
  const [dpr, setDpr] = useState<[number, number]>([1, 1.75]);
  const [reduced, setReduced] = useState(false);
  const isDark = theme === "dark";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const speed = reduced ? 0 : 1;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      resize={{ scroll: false, debounce: { scroll: 50, resize: 100 } }}
      aria-hidden="true"
    >
      <PerformanceMonitor
        onDecline={() => setDpr([1, 1])}
        onIncline={() => setDpr([1, 1.75])}
        flipflops={3}
      />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <Suspense fallback={null}>
        <ambientLight intensity={isDark ? 0.35 : 0.6} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={isDark ? 0.9 : 1.4}
          color={isDark ? "#c9d4ff" : "#ffffff"}
        />
        <pointLight position={[-5, -3, -2]} intensity={isDark ? 1.6 : 1.2} color="#63d4ff" />
        <pointLight position={[4, -4, 3]} intensity={isDark ? 1.3 : 0.9} color="#ff7ac2" />

        <Float speed={1.4 * speed} rotationIntensity={0.6 * speed} floatIntensity={1.2 * speed}>
          <FloatingKnot color={isDark ? "#9d84ff" : "#7c5cff"} speed={speed} />
        </Float>

        <Float speed={2 * speed} rotationIntensity={1 * speed} floatIntensity={2 * speed}>
          <Icosahedron args={[0.5, 0]} position={[-2.4, 1.6, -1]}>
            <meshStandardMaterial color="#63d4ff" metalness={0.7} roughness={0.2} />
          </Icosahedron>
        </Float>

        <Float speed={1.6 * speed} rotationIntensity={0.8 * speed} floatIntensity={1.6 * speed}>
          <Sphere args={[0.35, 32, 32]} position={[2.2, -1.4, -0.5]}>
            <meshStandardMaterial color="#ff7ac2" metalness={0.6} roughness={0.3} />
          </Sphere>
        </Float>
      </Suspense>
    </Canvas>
  );
}
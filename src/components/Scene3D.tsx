"use client";

import { Canvas, useFrame, type RootState } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Icosahedron, Torus, Points, PointMaterial, PerformanceMonitor, AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState, useMemo } from "react";
import * as THREE from "three";

// Silence THREE.Clock deprecation warning if triggered by R3F internals
if (typeof window !== "undefined") {
  const origWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("THREE.Clock")) return;
    origWarn(...args);
  };
}

// Interactive Central AI & Distributed System Core (Perfectly Round Circular Geometry)
function TechCore({ colorPrimary, colorAccent, speed }: { colorPrimary: string; colorAccent: string; speed: number }) {
  const coreRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state: RootState) => {
    const t = state.clock?.getElapsedTime?.() ?? (performance.now() * 0.001);
    const mouseX = state.pointer.x * 0.4;
    const mouseY = state.pointer.y * 0.4;

    if (coreRef.current) {
      coreRef.current.rotation.y = THREE.MathUtils.lerp(coreRef.current.rotation.y, mouseX + t * 0.25 * speed, 0.05);
      coreRef.current.rotation.x = THREE.MathUtils.lerp(coreRef.current.rotation.x, mouseY + t * 0.15 * speed, 0.05);
    }
    if (sphereRef.current) {
      const pulse = 1.15 + Math.sin(t * 1.6 * speed) * 0.03;
      sphereRef.current.scale.set(pulse, pulse, pulse);
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.y = -t * 0.3 * speed;
      wireframeRef.current.rotation.z = t * 0.2 * speed;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5 * speed) * 0.2;
      ringRef.current.rotation.y = t * 0.4 * speed;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI / 4 + Math.cos(t * 0.6 * speed) * 0.2;
      ring2Ref.current.rotation.y = -t * 0.35 * speed;
    }
  });

  return (
    <group ref={coreRef}>
      {/* Pristine Smooth Circular Core Sphere */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color={colorPrimary}
          roughness={0.15}
          metalness={0.8}
          emissive={colorPrimary}
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Outer Wireframe Sphere Cage */}
      <mesh ref={wireframeRef} scale={1.48}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshBasicMaterial color={colorAccent} wireframe transparent opacity={0.35} />
      </mesh>

      {/* Orbiting Orbital Ring 1 */}
      <mesh ref={ringRef} scale={1.85}>
        <torusGeometry args={[1, 0.018, 16, 100]} />
        <meshStandardMaterial color={colorAccent} metalness={0.9} roughness={0.1} emissive={colorAccent} emissiveIntensity={0.4} />
      </mesh>

      {/* Orbiting Orbital Ring 2 */}
      <mesh ref={ring2Ref} scale={2.2}>
        <torusGeometry args={[1, 0.012, 16, 100]} />
        <meshStandardMaterial color={colorPrimary} metalness={0.8} roughness={0.2} emissive={colorPrimary} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

// Particle Swarm background
function ParticleField({ count = 120, isDark }: { count?: number; isDark: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorA = new THREE.Color(isDark ? "#818cf8" : "#6366f1");
    const colorB = new THREE.Color(isDark ? "#38bdf8" : "#0284c7");

    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const mixed = colorA.clone().lerp(colorB, Math.random());
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return [pos, col];
  }, [count, isDark]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock?.getElapsedTime?.() ?? (performance.now() * 0.001);
    pointsRef.current.rotation.y = t * 0.04;
    pointsRef.current.rotation.x = Math.sin(t * 0.02) * 0.1;
  });

  return (
    <Points ref={pointsRef} positions={positions} colors={colors} stride={3}>
      <PointMaterial transparent vertexColors size={0.06} sizeAttenuation depthWrite={false} opacity={isDark ? 0.75 : 0.55} />
    </Points>
  );
}

// Orbiting Microservice / AI Node Satellites
function Satellites({ speed, isDark }: { speed: number; isDark: boolean }) {
  return (
    <>
      {/* Backend API Node */}
      <Float speed={2 * speed} rotationIntensity={1.2 * speed} floatIntensity={1.8 * speed}>
        <Icosahedron args={[0.42, 0]} position={[-2.5, 1.7, -0.5]}>
          <meshStandardMaterial color={isDark ? "#38bdf8" : "#0284c7"} metalness={0.8} roughness={0.25} />
        </Icosahedron>
      </Float>

      {/* AI ML Node */}
      <Float speed={1.7 * speed} rotationIntensity={0.9 * speed} floatIntensity={1.5 * speed}>
        <Sphere args={[0.32, 32, 32]} position={[2.4, -1.5, -0.3]}>
          <meshStandardMaterial color={isDark ? "#ec4899" : "#d946ef"} metalness={0.7} roughness={0.2} />
        </Sphere>
      </Float>

      {/* Real-time Streaming Node */}
      <Float speed={2.3 * speed} rotationIntensity={1.5 * speed} floatIntensity={2.1 * speed}>
        <Torus args={[0.25, 0.08, 16, 32]} position={[2.1, 1.8, -1.2]}>
          <meshStandardMaterial color={isDark ? "#34d399" : "#10b981"} metalness={0.85} roughness={0.15} />
        </Torus>
      </Float>

      {/* Cloud Infra Node */}
      <Float speed={1.5 * speed} rotationIntensity={0.7 * speed} floatIntensity={1.4 * speed}>
        <Icosahedron args={[0.28, 1]} position={[-2.2, -1.8, -0.8]}>
          <meshStandardMaterial color={isDark ? "#f59e0b" : "#d97706"} metalness={0.65} roughness={0.3} />
        </Icosahedron>
      </Float>
    </>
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
  const colorPrimary = isDark ? "#818cf8" : "#6366f1";
  const colorAccent = isDark ? "#38bdf8" : "#06b6d4";

  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 45 }}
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
        <ambientLight intensity={isDark ? 0.45 : 0.7} />
        <directionalLight
          position={[5, 6, 5]}
          intensity={isDark ? 1.1 : 1.6}
          color={isDark ? "#c7d2fe" : "#ffffff"}
        />
        <pointLight position={[-6, -4, -2]} intensity={isDark ? 1.8 : 1.4} color={colorAccent} />
        <pointLight position={[5, -5, 3]} intensity={isDark ? 1.5 : 1.1} color="#f472b6" />

        <Float speed={1.3 * speed} rotationIntensity={0.5 * speed} floatIntensity={1.1 * speed}>
          <TechCore colorPrimary={colorPrimary} colorAccent={colorAccent} speed={speed} />
        </Float>

        <Satellites speed={speed} isDark={isDark} />
        <ParticleField isDark={isDark} />
      </Suspense>
    </Canvas>
  );
}
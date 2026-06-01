"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";

function Pyramid({ position, scale = 1, opacity = 0.45 }: { position: [number, number, number]; scale?: number; opacity?: number }) {
  const ref = useRef<THREE.Group>(null!);
  const reduce = useReducedMotion();

  useFrame((state, delta) => {
    if (!ref.current) return;
    if (!reduce) {
      ref.current.rotation.y += delta * 0.18;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.06;
    }
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh>
        <coneGeometry args={[1, 1.55, 4, 1]} />
        <meshBasicMaterial
          color="#e8b86b"
          transparent
          opacity={opacity * 0.06}
          depthWrite={false}
        />
        <Edges
          threshold={1}
          color={new THREE.Color("#f0c989")}
          renderOrder={1}
        >
          <lineBasicMaterial
            attach="material"
            color="#f0c989"
            transparent
            opacity={opacity}
            depthTest={false}
          />
        </Edges>
      </mesh>
    </group>
  );
}

function ParallaxRig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null!);
  const target = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();
  const reduce = useReducedMotion();

  useFrame((state) => {
    if (!group.current || reduce) return;
    target.current.x = (state.pointer.x * viewport.width) / 18;
    target.current.y = (state.pointer.y * viewport.height) / 22;
    group.current.position.x +=
      (target.current.x - group.current.position.x) * 0.05;
    group.current.position.y +=
      (target.current.y - group.current.position.y) * 0.05;
    group.current.rotation.y = state.pointer.x * 0.08;
    group.current.rotation.x = -state.pointer.y * 0.05;
  });

  return <group ref={group}>{children}</group>;
}

export function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.4} />
      <ParallaxRig>
        <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.4}>
          <Pyramid position={[0.4, -0.4, 0]} scale={2.3} opacity={0.55} />
        </Float>
        <Float speed={0.7} rotationIntensity={0.2} floatIntensity={0.7}>
          <Pyramid position={[-2.4, 0.6, -2]} scale={0.9} opacity={0.25} />
        </Float>
        <Float speed={0.9} rotationIntensity={0.15} floatIntensity={0.5}>
          <Pyramid position={[2.6, 1.2, -1.5]} scale={0.7} opacity={0.2} />
        </Float>
      </ParallaxRig>
    </Canvas>
  );
}

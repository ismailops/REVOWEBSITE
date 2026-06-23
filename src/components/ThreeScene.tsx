"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { TorusKnot } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Shape() {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.15;
      ref.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <mesh ref={ref}>
      <TorusKnot args={[1, 0.3, 128, 16]} scale={1.5}>
        <meshBasicMaterial
          color="#d4a543"
          wireframe
          transparent
          opacity={0.08}
        />
      </TorusKnot>
    </mesh>
  );
}

export default function ThreeScene() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <Shape />
      </Canvas>
    </div>
  );
}

"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useRef, useEffect } from "react";
import * as THREE from "three";

function Rig() {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    function onMove(e: MouseEvent) {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      mouse.current.x * 0.15,
      0.03
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      mouse.current.y * 0.08,
      0.03
    );
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
  });

  return (
    <group ref={group}>
      <Sparkles
        count={90}
        scale={[12, 6, 6]}
        size={2.5}
        speed={0.25}
        opacity={0.55}
        color="#efe6d2"
        noise={1}
      />
      <Sparkles
        count={40}
        scale={[14, 4, 6]}
        size={5}
        speed={0.08}
        opacity={0.15}
        color="#c6a45a"
      />
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[2]">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
        <fog attach="fog" args={["#0f1115", 4, 14]} />
        <Rig />
      </Canvas>
    </div>
  );
}

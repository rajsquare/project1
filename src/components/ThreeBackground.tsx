"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const count = 150;

  const particles = useMemo(() => {
    const positions = [];
    const speeds = [];
    for (let i = 0; i < count; i++) {
      positions.push({
        x: (Math.random() - 0.5) * 10,
        y: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 5 - 2,
      });
      speeds.push({
        x: (Math.random() - 0.5) * 0.002,
        y: (Math.random() - 0.5) * 0.002 + 0.001,
        z: (Math.random() - 0.5) * 0.001,
      });
    }
    return { positions, speeds };
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime();
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const { x, y, z } = particles.positions[i];
      const speed = particles.speeds[i];

      dummy.position.set(
        x + Math.sin(time * speed.x * 100 + i) * 0.5 + mouseRef.current.x * 0.1,
        y + Math.cos(time * speed.y * 100 + i) * 0.5 + mouseRef.current.y * 0.05,
        z + Math.sin(time * speed.z * 100 + i * 0.5) * 0.3
      );

      const scale = 0.015 + Math.sin(time * 0.5 + i * 0.1) * 0.008;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  useMemo(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (typeof window !== "undefined") {
      window.addEventListener("mousemove", handleMouseMove);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#B59A68" transparent opacity={0.6} />
    </instancedMesh>
  );
}

function VolumetricLight() {
  const lightRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!lightRef.current) return;
    const time = clock.getElapsedTime();
    lightRef.current.rotation.z = time * 0.05;
    (lightRef.current.material as THREE.MeshBasicMaterial).opacity =
      0.03 + Math.sin(time * 0.3) * 0.01;
  });

  return (
    <mesh ref={lightRef} position={[0, 0, -3]}>
      <planeGeometry args={[15, 15]} />
      <meshBasicMaterial
        color="#B59A68"
        transparent
        opacity={0.03}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#111111"]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} intensity={0.5} color="#B59A68" />
        <Particles />
        <VolumetricLight />
      </Canvas>
    </div>
  );
}

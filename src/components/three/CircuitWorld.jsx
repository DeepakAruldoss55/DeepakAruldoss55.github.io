import React, { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

/**
 * 3D Isometric Architectural Circuit Grid for /projects and /deep-shop routes.
 */
const CircuitWorld = ({ tier = "high", wireframe = false, isDeepShop = false }) => {
  const gridGroupRef = useRef();
  const pulsesRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const pulseCount = tier === "high" ? 42 : 20;

  const pulses = useMemo(() => {
    return Array.from({ length: pulseCount }, (_, i) => ({
      x: ((i % 7) - 3) * 2.6,
      z: -3 - Math.floor(i / 7) * 2.4,
      yOffset: ((i % 5) - 2) * 1.6,
      speed: 0.7 + (i % 4) * 0.35,
      phase: i * 0.9,
      color: new THREE.Color(isDeepShop ? (i % 2 === 0 ? "#10B981" : "#38BDF8") : (i % 3 === 0 ? "#F59E0B" : "#10B981"))
    }));
  }, [pulseCount, isDeepShop]);

  useEffect(() => {
    if (!pulsesRef.current) return;
    pulses.forEach((p, i) => {
      pulsesRef.current.setColorAt(i, p.color);
    });
    if (pulsesRef.current.instanceColor) {
      pulsesRef.current.instanceColor.needsUpdate = true;
    }
  }, [pulses]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (gridGroupRef.current) {
      gridGroupRef.current.rotation.z = Math.sin(t * 0.12) * 0.05;
    }
    if (pulsesRef.current) {
      pulses.forEach((p, i) => {
        const slide = Math.sin(t * p.speed + p.phase) * 3.5;
        dummy.position.set(p.x + (i % 2 === 0 ? slide : 0), p.yOffset, p.z + (i % 2 === 1 ? slide : 0));
        dummy.rotation.set(t * 0.5, t * 0.7, 0);
        dummy.scale.setScalar(0.14);
        dummy.updateMatrix();
        pulsesRef.current.setMatrixAt(i, dummy.matrix);
      });
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={gridGroupRef}>
      {/* Tilted Architectural Grid Planes */}
      <gridHelper
        args={[34, 24, isDeepShop ? "#38BDF8" : "#10B981", "#1E293B"]}
        position={[0, -4.5, -8]}
        rotation={[0.25, 0, 0]}
      />
      <gridHelper
        args={[34, 24, "#F59E0B", "#0F172A"]}
        position={[0, 6.5, -11]}
        rotation={[-0.2, 0.2, 0]}
      />

      {/* Glowing Data Packet Cubes */}
      <instancedMesh ref={pulsesRef} args={[null, null, pulseCount]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          roughness={0.2}
          metalness={0.8}
          emissive={isDeepShop ? "#38BDF8" : "#10B981"}
          emissiveIntensity={0.65}
          wireframe={wireframe}
        />
      </instancedMesh>

      <Sparkles
        count={tier === "high" ? 70 : 30}
        scale={[20, 16, 12]}
        size={2.2}
        speed={0.4}
        opacity={0.5}
        color={isDeepShop ? "#38BDF8" : "#10B981"}
      />
    </group>
  );
};

export default CircuitWorld;

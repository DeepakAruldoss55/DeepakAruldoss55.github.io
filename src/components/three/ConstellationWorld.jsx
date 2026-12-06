import React, { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * AI-Native Futuristic Background (Zero space/starfield dots):
 * - Animated 3D AI Neural Waveform Mesh (rippling emerald/gold tensor wave)
 * - Rotating Concentric AI Scanner / Telemetry Rings
 * - Vertical Digital Inference Bars rising along the flanks
 */
const ConstellationWorld = ({ tier = "high", wireframe = false, burstSignal = 0 }) => {
  const waveMeshRef = useRef();
  const scannerGroupRef = useRef();
  const barsRef = useRef();
  const pulseRingRef = useRef();
  const burstProgress = useRef(1);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Build rippling 3D AI Neural Waveform Plane Geometry
  const segX = tier === "high" ? 36 : 22;
  const segY = tier === "high" ? 48 : 28;
  const waveGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(26, 36, segX, segY);
    return geo;
  }, [segX, segY]);

  // Vertical AI Telemetry / Inference Signal Bars on left & right flanks
  const barCount = tier === "high" ? 28 : 14;
  const bars = useMemo(() => {
    return Array.from({ length: barCount }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const lane = Math.floor(i / 2);
      return {
        x: side * (5.6 + (lane % 3) * 1.45),
        y: 10 - (lane / (barCount / 2)) * 24,
        z: -5.5 - (lane % 3) * 1.3,
        speed: 1.2 + (i % 5) * 0.45,
        phase: i * 0.75,
        color: new THREE.Color(i % 4 === 0 ? "#F59E0B" : "#10B981")
      };
    });
  }, [barCount]);

  useEffect(() => {
    if (burstSignal > 0) {
      burstProgress.current = 0;
    }
  }, [burstSignal]);

  useEffect(() => {
    if (barsRef.current) {
      bars.forEach((b, i) => barsRef.current.setColorAt(i, b.color));
      if (barsRef.current.instanceColor) barsRef.current.instanceColor.needsUpdate = true;
    }
  }, [bars]);

  useEffect(() => {
    return () => {
      waveGeometry.dispose();
    };
  }, [waveGeometry]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Animate AI Neural Waveform surface
    if (waveMeshRef.current) {
      const pos = waveMeshRef.current.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z =
          Math.sin(x * 0.42 + t * 1.15) * 0.55 +
          Math.cos(y * 0.35 + t * 0.85) * 0.45;
        pos.setZ(i, z);
      }
      pos.needsUpdate = true;
    }

    // Rotate concentric AI Scanner HUD Rings
    if (scannerGroupRef.current) {
      scannerGroupRef.current.children.forEach((child, idx) => {
        child.rotation.z = t * (idx % 2 === 0 ? 0.22 : -0.18) * (1 + idx * 0.12);
      });
    }

    // Animate vertical AI inference telemetry bars
    if (barsRef.current) {
      for (let i = 0; i < bars.length; i++) {
        const b = bars[i];
        const heightScale = 0.45 + (Math.sin(t * b.speed + b.phase) * 0.5 + 0.5) * 1.45;
        dummy.position.set(b.x, b.y, b.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.055, heightScale, 0.055);
        dummy.updateMatrix();
        barsRef.current.setMatrixAt(i, dummy.matrix);
      }
      barsRef.current.instanceMatrix.needsUpdate = true;
    }

    // Click pulse wave
    if (pulseRingRef.current) {
      if (burstProgress.current < 1) {
        burstProgress.current = Math.min(1, burstProgress.current + delta * 1.3);
        const s = 0.6 + burstProgress.current * 11;
        pulseRingRef.current.scale.set(s, s, s);
        pulseRingRef.current.material.opacity = (1 - burstProgress.current) * 0.5;
        pulseRingRef.current.visible = true;
      } else {
        pulseRingRef.current.visible = false;
      }
    }
  });

  return (
    <group>
      {/* Flowing 3D AI Neural Waveform Mesh */}
      <mesh
        ref={waveMeshRef}
        geometry={waveGeometry}
        position={[0, -2, -9.2]}
        rotation={[-0.22, 0, 0]}
      >
        <meshBasicMaterial
          color="#10B981"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>

      {/* Concentric AI Neural Scanner HUD Rings */}
      <group ref={scannerGroupRef} position={[0, 1.5, -7.2]}>
        <mesh>
          <ringGeometry args={[3.4, 3.45, 64]} />
          <meshBasicMaterial color="#10B981" transparent opacity={0.22} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <ringGeometry args={[5.1, 5.14, 64, 1, 0, Math.PI * 1.35]} />
          <meshBasicMaterial color="#F59E0B" transparent opacity={0.22} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -9.5, -0.5]}>
          <ringGeometry args={[4.2, 4.25, 64, 1, 0, Math.PI * 1.5]} />
          <meshBasicMaterial color="#34D399" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Vertical AI Inference Telemetry Bars */}
      <instancedMesh ref={barsRef} args={[null, null, bars.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          roughness={0.2}
          metalness={0.8}
          emissive="#10B981"
          emissiveIntensity={0.75}
          transparent
          opacity={0.55}
          wireframe={wireframe}
        />
      </instancedMesh>

      {/* Interactive Pulse Ring */}
      <mesh ref={pulseRingRef} position={[0, 0, -3.5]} visible={false}>
        <torusGeometry args={[1, 0.025, 12, 48]} />
        <meshBasicMaterial color="#34D399" transparent opacity={0} />
      </mesh>
    </group>
  );
};

export default ConstellationWorld;

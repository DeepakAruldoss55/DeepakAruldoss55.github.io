import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";

/**
 * Mini 3D AI Agent Robot Head for the Sara AI Chatbot launcher.
 * Matches the Hero AI Agent aesthetic with blinking emerald/gold visor eyes & neural antenna.
 */
const MiniAgentHead = ({ isActive }) => {
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const antennaRef = useRef();
  const blinkRef = useRef(0);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * (isActive ? 3.2 : 1.3)) * 0.35;
      headRef.current.rotation.x = Math.cos(t * 1.1) * 0.12;
      headRef.current.position.y = Math.sin(t * 2.4) * 0.08;
    }

    // Periodic blink
    blinkRef.current += delta;
    const isBlinking = blinkRef.current > 3.2 && blinkRef.current < 3.35;
    if (blinkRef.current >= 3.35) blinkRef.current = 0;

    const targetScaleY = isBlinking ? 0.15 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = targetScaleY;
      rightEyeRef.current.scale.y = targetScaleY;
    }

    if (antennaRef.current) {
      const s = 1 + Math.sin(t * (isActive ? 8 : 3.5)) * 0.22;
      antennaRef.current.scale.setScalar(s);
    }
  });

  const eyeColor = isActive ? "#FBBF24" : "#34D399";
  const eyeEmissive = isActive ? "#F59E0B" : "#10B981";

  return (
    <group ref={headRef} position={[0, -0.08, 0]}>
      {/* Obsidian Rounded AI Head */}
      <RoundedBox args={[1.65, 1.28, 1.2]} radius={0.36} smoothness={5}>
        <meshStandardMaterial color="#0F172A" roughness={0.22} metalness={0.85} />
      </RoundedBox>

      {/* Glossy Visor */}
      <RoundedBox args={[1.34, 0.82, 0.16]} radius={0.18} smoothness={4} position={[0, -0.02, 0.56]}>
        <meshStandardMaterial color="#030712" roughness={0.08} metalness={0.95} />
      </RoundedBox>

      {/* Glowing Eyes */}
      <mesh ref={leftEyeRef} position={[-0.33, 0.03, 0.67]}>
        <capsuleGeometry args={[0.13, 0.15, 6, 12]} />
        <meshStandardMaterial color={eyeColor} emissive={eyeEmissive} emissiveIntensity={2.4} />
      </mesh>
      <mesh ref={rightEyeRef} position={[0.33, 0.03, 0.67]}>
        <capsuleGeometry args={[0.13, 0.15, 6, 12]} />
        <meshStandardMaterial color={eyeColor} emissive={eyeEmissive} emissiveIntensity={2.4} />
      </mesh>

      {/* Side Ear Pods */}
      <mesh position={[-0.9, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.24, 0.24, 0.16, 16]} />
        <meshStandardMaterial color="#1E293B" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0.9, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.24, 0.24, 0.16, 16]} />
        <meshStandardMaterial color="#1E293B" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Crown Antenna + Signal Beacon */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.04, 0.055, 0.34, 10]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh ref={antennaRef} position={[0, 1.02, 0]}>
        <sphereGeometry args={[0.14, 14, 14]} />
        <meshStandardMaterial color={eyeColor} emissive={eyeEmissive} emissiveIntensity={2.4} />
      </mesh>
    </group>
  );
};

const SaraOrb3D = ({ isActive = false }) => {
  return (
    <div style={{ width: "48px", height: "48px", pointerEvents: "none" }}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.15, 3.6], fov: 44 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 5, 4]} intensity={1.8} color="#F8FAFC" />
        <pointLight position={[3, 2, 4]} intensity={2.2} color="#10B981" />
        <pointLight position={[-3, -2, 3]} intensity={1.6} color="#F59E0B" />
        <MiniAgentHead isActive={isActive} />
      </Canvas>
    </div>
  );
};

export default SaraOrb3D;

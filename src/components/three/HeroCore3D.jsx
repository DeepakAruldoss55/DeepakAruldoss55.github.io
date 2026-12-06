import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

/**
 * Interactive 3D Autonomous AI Agent that tracks mouse movement,
 * reacts to hover (visor glow, ear pods expand, friendly wave, eye expression),
 * and performs a joyful greeting pulse on click.
 */
const AIAgentMesh = ({ wireframe = false, onAgentClick, pointerRef, isCardHovered }) => {
  const rootRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftHandRef = useRef();
  const rightHandRef = useRef();
  const leftEarRef = useRef();
  const rightEarRef = useRef();
  const antennaOrbRef = useRef();
  const chestCoreRef = useRef();
  const haloRingRef = useRef();
  const pulseRingRef = useRef();

  const [isDirectHover, setIsDirectHover] = useState(false);
  const greetSpinRef = useRef(0);
  const pulseRef = useRef(1);
  const blinkTimerRef = useRef(0);
  const isBlinkingRef = useRef(false);

  const hovered = isDirectHover || isCardHovered;

  const handleClick = (e) => {
    e.stopPropagation();
    greetSpinRef.current = Math.PI * 2;
    pulseRef.current = 0;
    onAgentClick?.();
  };

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x; // -1 to 1
    const py = pointerRef.current.y; // -1 to 1
    const smooth = Math.min(1, delta * 7.5);

    // Periodic natural eye blink
    blinkTimerRef.current += delta;
    if (!isBlinkingRef.current && blinkTimerRef.current > 3.6) {
      isBlinkingRef.current = true;
      blinkTimerRef.current = 0;
    } else if (isBlinkingRef.current && blinkTimerRef.current > 0.13) {
      isBlinkingRef.current = false;
      blinkTimerRef.current = 0;
    }

    // Click greeting spin & bounce
    if (greetSpinRef.current > 0.01) {
      const step = Math.min(greetSpinRef.current, delta * 9.5);
      greetSpinRef.current -= step;
      if (rootRef.current) {
        rootRef.current.rotation.y += step;
      }
    } else if (rootRef.current) {
      // Subtle body sway toward cursor
      const targetBodyY = px * 0.25;
      const targetBodyX = -py * 0.1;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetBodyY, smooth * 0.7);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetBodyX, smooth * 0.7);
    }

    // Head tracks cursor/finger smoothly, with gentle autonomous glance when idle
    if (headRef.current) {
      const idleX = hovered ? 0 : Math.sin(t * 0.85) * 0.22;
      const idleY = hovered ? 0 : Math.cos(t * 0.65) * 0.09;
      const targetHeadY = hovered ? px * 0.55 : idleX;
      const targetHeadX = hovered ? -py * 0.35 : idleY;
      const targetHeadZ = hovered ? -px * 0.12 : Math.sin(t * 0.6) * 0.04;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetHeadY, smooth);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetHeadX, smooth);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, targetHeadZ, smooth);
    }

    // Eyes track pointer/finger + blink + happy scale on hover/touch
    const eyeScaleY = isBlinkingRef.current ? 0.12 : hovered ? 1.18 : 1.0;
    const eyeOffsetX = hovered ? px * 0.08 : Math.sin(t * 0.85) * 0.04;
    const eyeOffsetY = hovered ? py * 0.05 : Math.cos(t * 0.65) * 0.02;

    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.position.x = THREE.MathUtils.lerp(leftEyeRef.current.position.x, -0.32 + eyeOffsetX, smooth * 1.4);
      leftEyeRef.current.position.y = THREE.MathUtils.lerp(leftEyeRef.current.position.y, 0.02 + eyeOffsetY, smooth * 1.4);
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, eyeScaleY, smooth * 2.2);

      rightEyeRef.current.position.x = THREE.MathUtils.lerp(rightEyeRef.current.position.x, 0.32 + eyeOffsetX, smooth * 1.4);
      rightEyeRef.current.position.y = THREE.MathUtils.lerp(rightEyeRef.current.position.y, 0.02 + eyeOffsetY, smooth * 1.4);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, eyeScaleY, smooth * 2.2);
    }

    // Ear pods expand slightly on hover
    if (leftEarRef.current && rightEarRef.current) {
      const earX = hovered ? 0.96 : 0.86;
      leftEarRef.current.position.x = THREE.MathUtils.lerp(leftEarRef.current.position.x, -earX, smooth);
      rightEarRef.current.position.x = THREE.MathUtils.lerp(rightEarRef.current.position.x, earX, smooth);
    }

    // Floating hands: gentle idle hover, friendly wave on hover!
    if (rightHandRef.current && leftHandRef.current) {
      if (hovered) {
        rightHandRef.current.position.y = THREE.MathUtils.lerp(
          rightHandRef.current.position.y,
          0.18 + Math.sin(t * 7.5) * 0.18,
          smooth
        );
        rightHandRef.current.position.x = THREE.MathUtils.lerp(
          rightHandRef.current.position.x,
          1.18 + Math.cos(t * 7.5) * 0.1,
          smooth
        );
        rightHandRef.current.rotation.z = Math.sin(t * 7.5) * 0.45 - 0.35;
      } else {
        rightHandRef.current.position.y = THREE.MathUtils.lerp(
          rightHandRef.current.position.y,
          -0.65 + Math.sin(t * 2.4) * 0.08,
          smooth
        );
        rightHandRef.current.position.x = THREE.MathUtils.lerp(rightHandRef.current.position.x, 1.02, smooth);
        rightHandRef.current.rotation.z = THREE.MathUtils.lerp(rightHandRef.current.rotation.z, 0.12, smooth);
      }

      leftHandRef.current.position.y = -0.65 + Math.cos(t * 2.4) * 0.08;
      leftHandRef.current.position.x = THREE.MathUtils.lerp(leftHandRef.current.position.x, hovered ? -1.08 : -1.02, smooth);
    }

    // Antenna signal beacon pulse
    if (antennaOrbRef.current) {
      const s = 1 + Math.sin(t * (hovered ? 7 : 3)) * 0.18;
      antennaOrbRef.current.scale.setScalar(s);
    }

    // Chest reactor core rotation & pulse
    if (chestCoreRef.current) {
      chestCoreRef.current.rotation.z = t * (hovered ? 2.5 : 0.8);
    }

    // Floating holographic orbit ring around torso
    if (haloRingRef.current) {
      haloRingRef.current.rotation.z = t * (hovered ? 1.8 : 0.55);
      haloRingRef.current.rotation.x = 1.32 + py * 0.25;
      haloRingRef.current.rotation.y = px * 0.25;
    }

    // Click pulse shockwave ring
    if (pulseRingRef.current) {
      if (pulseRef.current < 1) {
        pulseRef.current = Math.min(1, pulseRef.current + delta * 1.9);
        const s = 0.8 + pulseRef.current * 3.4;
        pulseRingRef.current.scale.set(s, s, s);
        pulseRingRef.current.material.opacity = (1 - pulseRef.current) * 0.85;
        pulseRingRef.current.visible = true;
      } else {
        pulseRingRef.current.visible = false;
      }
    }
  });

  const accentColor = hovered ? "#FBBF24" : "#34D399";
  const accentEmissive = hovered ? "#F59E0B" : "#10B981";

  return (
    <Float speed={2.3} rotationIntensity={0.18} floatIntensity={0.55}>
      <group
        ref={rootRef}
        position={[0, 0.12, 0]}
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          setIsDirectHover(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setIsDirectHover(false);
          document.body.style.cursor = "auto";
        }}
      >
        {/* === AI AGENT HEAD === */}
        <group ref={headRef} position={[0, 0.72, 0]}>
          {/* Sleek Obsidian Metallic Helmet */}
          <RoundedBox args={[1.56, 1.18, 1.16]} radius={0.34} smoothness={6}>
            <meshStandardMaterial
              color="#111827"
              roughness={0.22}
              metalness={0.82}
              wireframe={wireframe}
            />
          </RoundedBox>

          {/* Subtle Top Emerald Trim Strip */}
          <RoundedBox args={[0.92, 0.08, 0.72]} radius={0.03} position={[0, 0.6, 0]}>
            <meshStandardMaterial
              color={accentColor}
              emissive={accentEmissive}
              emissiveIntensity={hovered ? 1.4 : 0.8}
              roughness={0.2}
              metalness={0.6}
            />
          </RoundedBox>

          {/* Dark Glossy Visor Faceplate */}
          <RoundedBox args={[1.28, 0.78, 0.16]} radius={0.18} smoothness={5} position={[0, -0.02, 0.54]}>
            <meshStandardMaterial
              color="#040812"
              roughness={0.08}
              metalness={0.95}
              wireframe={wireframe}
            />
          </RoundedBox>

          {/* Glowing Left Eye */}
          <mesh ref={leftEyeRef} position={[-0.32, 0.02, 0.64]}>
            <capsuleGeometry args={[0.11, 0.14, 8, 16]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentEmissive}
              emissiveIntensity={hovered ? 2.4 : 1.7}
              roughness={0.1}
            />
          </mesh>

          {/* Glowing Right Eye */}
          <mesh ref={rightEyeRef} position={[0.32, 0.02, 0.64]}>
            <capsuleGeometry args={[0.11, 0.14, 8, 16]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentEmissive}
              emissiveIntensity={hovered ? 2.4 : 1.7}
              roughness={0.1}
            />
          </mesh>

          {/* Subtle Cyber Smile Bar (visible & brighter on hover) */}
          <mesh position={[0, -0.22, 0.64]}>
            <boxGeometry args={[hovered ? 0.34 : 0.2, 0.045, 0.03]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentEmissive}
              emissiveIntensity={hovered ? 2.0 : 0.9}
            />
          </mesh>

          {/* Left & Right Ear Audio Pods */}
          <group ref={leftEarRef} position={[-0.86, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.24, 0.24, 0.16, 24]} />
              <meshStandardMaterial color="#1E293B" roughness={0.25} metalness={0.88} wireframe={wireframe} />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]} position={[-0.09, 0, 0]}>
              <torusGeometry args={[0.17, 0.028, 12, 32]} />
              <meshStandardMaterial color={accentColor} emissive={accentEmissive} emissiveIntensity={1.5} />
            </mesh>
          </group>

          <group ref={rightEarRef} position={[0.86, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.24, 0.24, 0.16, 24]} />
              <meshStandardMaterial color="#1E293B" roughness={0.25} metalness={0.88} wireframe={wireframe} />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]} position={[0.09, 0, 0]}>
              <torusGeometry args={[0.17, 0.028, 12, 32]} />
              <meshStandardMaterial color={accentColor} emissive={accentEmissive} emissiveIntensity={1.5} />
            </mesh>
          </group>

          {/* Crown Neural Antenna */}
          <mesh position={[0, 0.78, 0]}>
            <cylinderGeometry args={[0.03, 0.045, 0.36, 12]} />
            <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh ref={antennaOrbRef} position={[0, 1.0, 0]}>
            <sphereGeometry args={[0.11, 20, 20]} />
            <meshStandardMaterial
              color={hovered ? "#FBBF24" : "#10B981"}
              emissive={hovered ? "#F59E0B" : "#10B981"}
              emissiveIntensity={2.2}
              roughness={0.15}
            />
          </mesh>
        </group>

        {/* === FLOATING TORSO === */}
        <group position={[0, -0.58, 0]}>
          {/* Neck Connector Ring */}
          <mesh position={[0, 0.56, 0]}>
            <cylinderGeometry args={[0.24, 0.3, 0.18, 20]} />
            <meshStandardMaterial color="#1E293B" metalness={0.85} roughness={0.25} />
          </mesh>

          {/* Tapered Obsidian Cyber Torso */}
          <RoundedBox args={[1.16, 1.0, 0.82]} radius={0.28} smoothness={5}>
            <meshStandardMaterial
              color="#0F172A"
              roughness={0.24}
              metalness={0.84}
              wireframe={wireframe}
            />
          </RoundedBox>

          {/* Glowing AI Arc Reactor Core on Chest */}
          <group ref={chestCoreRef} position={[0, 0.05, 0.42]}>
            <mesh>
              <torusGeometry args={[0.24, 0.035, 14, 36]} />
              <meshStandardMaterial
                color="#10B981"
                emissive="#10B981"
                emissiveIntensity={hovered ? 2.0 : 1.2}
              />
            </mesh>
            <mesh>
              <octahedronGeometry args={[0.13, 0]} />
              <meshStandardMaterial
                color="#FBBF24"
                emissive="#F59E0B"
                emissiveIntensity={hovered ? 2.2 : 1.3}
              />
            </mesh>
          </group>

          {/* Antigravity Thruster Glow Cone Underneath */}
          <mesh position={[0, -0.62, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.36, 0.26, 24]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentEmissive}
              emissiveIntensity={hovered ? 1.8 : 1.0}
              transparent
              opacity={0.75}
            />
          </mesh>
        </group>

        {/* === FLOATING ARTICULATED HANDS === */}
        <mesh ref={leftHandRef} position={[-1.02, -0.65, 0.12]} rotation={[0, 0, -0.15]}>
          <capsuleGeometry args={[0.15, 0.32, 8, 16]} />
          <meshStandardMaterial color="#1E293B" roughness={0.22} metalness={0.85} wireframe={wireframe} />
        </mesh>

        <mesh ref={rightHandRef} position={[1.02, -0.65, 0.12]} rotation={[0, 0, 0.15]}>
          <capsuleGeometry args={[0.15, 0.32, 8, 16]} />
          <meshStandardMaterial
            color={hovered ? "#10B981" : "#1E293B"}
            emissive={hovered ? "#10B981" : "#000000"}
            emissiveIntensity={hovered ? 0.55 : 0}
            roughness={0.22}
            metalness={0.85}
            wireframe={wireframe}
          />
        </mesh>

        {/* === HOLOGRAPHIC AURA RING === */}
        <mesh ref={haloRingRef} position={[0, -0.25, 0]} rotation={[1.32, 0, 0]}>
          <torusGeometry args={[1.65, 0.022, 16, 80]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentEmissive}
            emissiveIntensity={hovered ? 1.7 : 0.9}
            transparent
            opacity={0.8}
          />
        </mesh>

        {/* === CLICK SHOCKWAVE RING === */}
        <mesh ref={pulseRingRef} position={[0, 0, 0]} visible={false}>
          <torusGeometry args={[0.9, 0.035, 12, 48]} />
          <meshBasicMaterial color="#FBBF24" transparent opacity={0} />
        </mesh>
      </group>
    </Float>
  );
};

const HeroCore3D = ({ wireframe = false, tier = "high", onInteract }) => {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 576
  );

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 576);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const touchTimeoutRef = useRef(null);

  const updatePointerFromClient = (clientX, clientY) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
  };

  const handleMouseMove = (e) => {
    updatePointerFromClient(e.clientX, e.clientY);
  };

  const handleMouseLeave = () => {
    setIsCardHovered(false);
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  const handleTouchStart = (e) => {
    if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
    setIsCardHovered(true);
    if (e.touches && e.touches[0]) {
      updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      setIsCardHovered(true);
      updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = () => {
    // Keep the happy wave active briefly after tap/release on mobile
    if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
    touchTimeoutRef.current = setTimeout(() => {
      setIsCardHovered(false);
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    }, 1100);
  };

  useEffect(() => {
    return () => {
      if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
    };
  }, []);

  const handleAgentClick = () => {
    onInteract?.();
  };

  return (
    <div
      ref={containerRef}
      className="hero-agent-stage position-relative"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        width: "100%",
        height: isCompact ? "280px" : "360px",
        borderRadius: "24px",
        overflow: "hidden",
        touchAction: "pan-y",
        background: isCardHovered
          ? "radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.16), rgba(16, 185, 129, 0.12) 45%, rgba(9, 13, 22, 0.45) 80%)"
          : "radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.16), rgba(9, 13, 22, 0.4) 75%)",
        transition: "background 0.4s ease"
      }}
    >
      <Canvas
        dpr={tier === "high" ? [1, 1.75] : [1, 1.25]}
        camera={{ position: [0, 0.2, isCompact ? 5.95 : 5.1], fov: isCompact ? 45 : 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#F8FAFC" />
        <pointLight position={[4, 2, 4]} intensity={2.2} color="#10B981" />
        <pointLight position={[-4, -2, 3]} intensity={1.8} color="#F59E0B" />
        <spotLight position={[0, 5, 4]} angle={0.55} penumbra={1} intensity={1.5} color="#34D399" />

        <AIAgentMesh
          wireframe={wireframe}
          onAgentClick={handleAgentClick}
          pointerRef={pointerRef}
          isCardHovered={isCardHovered}
        />

        <ContactShadows
          position={[0, -1.65, 0]}
          opacity={0.55}
          scale={5.5}
          blur={2.4}
          far={3}
          color="#10B981"
        />
      </Canvas>
    </div>
  );
};

export default HeroCore3D;

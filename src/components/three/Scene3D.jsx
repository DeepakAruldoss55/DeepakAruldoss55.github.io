import React, { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLocation } from "react-router-dom";
import * as THREE from "three";
import { usePerformance } from "../../context/PerformanceContext";
import { useEngagement } from "../../context/EngagementContext";
import ConstellationWorld from "./ConstellationWorld";
import CircuitWorld from "./CircuitWorld";

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    // Gracefully silence WebGL context errors and allow 2D UI to stay usable
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Scroll-choreographed + mouse-parallax camera controller.
 */
const CameraRig = () => {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRatioRef = useRef(0);

  useEffect(() => {
    const onMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        mouseRef.current.x = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
        mouseRef.current.y = -(e.touches[0].clientY / window.innerHeight - 0.5) * 2;
      }
    };
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatioRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    onScroll();
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((_, delta) => {
    const s = scrollRatioRef.current;
    const targetX = mouseRef.current.x * 0.85 + Math.sin(s * Math.PI * 2) * 0.9;
    const targetY = 3.5 - s * 11.5 + mouseRef.current.y * 0.55;
    const targetZ = 7.5 - Math.sin(s * Math.PI) * 1.8;

    const lerpSpeed = Math.min(1, delta * 3.5);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, lerpSpeed);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, lerpSpeed);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, lerpSpeed);
    camera.lookAt(0, targetY - 0.4, -4);
  });

  return null;
};

const Scene3D = () => {
  const { pathname } = useLocation();
  const { is3DEnabled, tier, wireframeMode } = usePerformance();
  const { burstSignal } = useEngagement();

  if (!is3DEnabled) return null;

  const isProjects = pathname === "/projects";
  const isDeepShop = pathname === "/deep-shop" || pathname === "/deepshop";

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
          pointerEvents: "none"
        }}
      >
        <Canvas
          dpr={tier === "high" ? [1, 1.5] : [1, 1.15]}
          camera={{ position: [0, 3.5, 7.5], fov: 50, near: 0.1, far: 60 }}
          gl={{ antialias: tier === "high", alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[6, 8, 6]} intensity={1.6} color="#10B981" />
          <pointLight position={[-6, -4, 4]} intensity={1.2} color="#F59E0B" />
          <fog attach="fog" args={["#090D16", 8, 30]} />

          <CameraRig />

          {isProjects || isDeepShop ? (
            <CircuitWorld tier={tier} wireframe={wireframeMode} isDeepShop={isDeepShop} />
          ) : (
            <ConstellationWorld tier={tier} wireframe={wireframeMode} burstSignal={burstSignal} />
          )}
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};

export default Scene3D;

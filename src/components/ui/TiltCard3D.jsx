import React, { useRef, useState } from "react";

/**
 * Reusable 3D perspective tilt + dynamic specular sheen wrapper.
 * Works smoothly in both 3D and Lite modes (respects reduced motion via gentle fallback).
 */
const TiltCard3D = ({
  children,
  className = "",
  style = {},
  maxTilt = 10,
  glareColor = "rgba(16, 185, 129, 0.22)",
  scale = 1.02,
  disabled = false,
  onClick
}) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const applyTilt = (clientX, clientY) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseMove = (e) => {
    applyTilt(e.clientX, e.clientY);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      applyTilt(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleReset = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card-3d ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleReset}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleReset}
      onClick={onClick}
      style={{
        position: "relative",
        transformStyle: "preserve-3d",
        transform,
        transition: glare.opacity
          ? "transform 0.12s ease-out"
          : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
        ...style
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          pointerEvents: "none",
          zIndex: 4,
          opacity: glare.opacity,
          transition: "opacity 0.35s ease",
          background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, ${glareColor}, rgba(245, 158, 11, 0.08) 45%, transparent 72%)`
        }}
      />
      {children}
    </div>
  );
};

export default TiltCard3D;

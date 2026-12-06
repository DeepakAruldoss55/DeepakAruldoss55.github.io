import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";

const PerformanceContext = createContext(null);

const detectWebGL = () => {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch (e) {
    return false;
  }
};

const detectInitialTier = () => {
  if (typeof window === "undefined") return "lite";
  const reducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !detectWebGL()) return "lite";

  const isMobile =
    window.innerWidth < 768 ||
    (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches);
  const cores = navigator.hardwareConcurrency || 4;

  if (isMobile) return "medium";
  if (cores <= 2) return "medium";
  return "high";
};

export const PerformanceProvider = ({ children }) => {
  const [tier, setTier] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio_3d_mode");
      if (saved === "lite") return "lite";
      if (saved === "3d") return detectWebGL() ? "high" : "lite";
    } catch (e) {
      // ignore storage errors
    }
    return detectInitialTier();
  });

  const [wireframeMode, setWireframeMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [webglSupported] = useState(() => (typeof window !== "undefined" ? detectWebGL() : false));
  const audioCtxRef = useRef(null);

  const is3DEnabled = tier !== "lite" && webglSupported;

  useEffect(() => {
    const media = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!media) return undefined;
    const onChange = (e) => {
      if (e.matches) setTier("lite");
    };
    media.addEventListener?.("change", onChange);
    return () => media.removeEventListener?.("change", onChange);
  }, []);

  const toggle3DMode = useCallback(() => {
    setTier((prev) => {
      const next = prev === "lite" ? (webglSupported ? "high" : "lite") : "lite";
      try {
        localStorage.setItem("portfolio_3d_mode", next === "lite" ? "lite" : "3d");
      } catch (e) {
        // ignore
      }
      return next;
    });
  }, [webglSupported]);

  const toggleWireframe = useCallback(() => {
    setWireframeMode((prev) => !prev);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const playSound = useCallback(
    (type = "click") => {
      if (!soundEnabled || typeof window === "undefined") return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") ctx.resume();

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === "hover") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(680, now + 0.05);
          gain.gain.setValueAtTime(0.025, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
          osc.start(now);
          osc.stop(now + 0.06);
        } else if (type === "unlock") {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.08);
          osc.frequency.setValueAtTime(783.99, now + 0.16);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
          osc.start(now);
          osc.stop(now + 0.33);
        } else if (type === "pulse") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.exponentialRampToValueAtTime(440, now + 0.14);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          osc.start(now);
          osc.stop(now + 0.19);
        } else {
          osc.type = "sine";
          osc.frequency.setValueAtTime(420, now);
          osc.frequency.exponentialRampToValueAtTime(300, now + 0.07);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.start(now);
          osc.stop(now + 0.085);
        }
      } catch (e) {
        // ignore audio errors
      }
    },
    [soundEnabled]
  );

  return (
    <PerformanceContext.Provider
      value={{
        tier,
        is3DEnabled,
        webglSupported,
        wireframeMode,
        soundEnabled,
        toggle3DMode,
        toggleWireframe,
        toggleSound,
        playSound
      }}
    >
      {children}
    </PerformanceContext.Provider>
  );
};

export const usePerformance = () => {
  const ctx = useContext(PerformanceContext);
  if (!ctx) {
    throw new Error("usePerformance must be used within PerformanceProvider");
  }
  return ctx;
};

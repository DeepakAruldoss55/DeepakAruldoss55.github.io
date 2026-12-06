import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { usePerformance } from "./PerformanceContext";

const EngagementContext = createContext(null);

export const EXPLORER_MILESTONES = [
  { id: "hero-core", label: "Greet the Hero AI Agent", icon: "bi-robot" },
  { id: "skills-galaxy", label: "Explore Technical Arsenal", icon: "bi-diagram-3" },
  { id: "career-cert", label: "Explore Career or Certificates", icon: "bi-award" },
  { id: "projects", label: "Browse Projects / DeepShop", icon: "bi-rocket-takeoff" },
  { id: "sara-ai", label: "Chat with Sara AI Guide", icon: "bi-stars" }
];

export const EngagementProvider = ({ children }) => {
  const { playSound } = usePerformance();

  const [exploredZones, setExploredZones] = useState(() => {
    try {
      const saved = sessionStorage.getItem("portfolio_explored_zones");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [persona, setPersona] = useState("all"); // all | recruiter | tech-lead | client
  const [activeSection, setActiveSection] = useState("hero");
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);
  const [toast, setToast] = useState(null);
  const [saraRequest, setSaraRequest] = useState(null); // { prompt, ts }

  const showToast = useCallback((message, accent = "emerald") => {
    setToast({ message, accent, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const markExplored = useCallback((zoneId) => {
    setExploredZones((prev) => (prev.includes(zoneId) ? prev : [...prev, zoneId]));
  }, []);

  const triggerBurst = useCallback(() => {
    setBurstSignal((b) => b + 1);
  }, []);

  const askSara = useCallback((prompt = "") => {
    setSaraRequest({ prompt, ts: Date.now() });
  }, []);

  const copyEmail = useCallback(() => {
    const email = "adeepakplm55@gmail.com";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        playSound("click");
        showToast("Copied adeepakplm55@gmail.com to clipboard", "emerald");
      });
    } else {
      showToast("Email: adeepakplm55@gmail.com", "emerald");
    }
  }, [playSound, showToast]);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsCommandPaletteOpen(false);
        setIsContactModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const allExplored = exploredZones.length >= EXPLORER_MILESTONES.length;

  return (
    <EngagementContext.Provider
      value={{
        exploredZones,
        allExplored,
        markExplored,
        persona,
        setPersona,
        activeSection,
        setActiveSection,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        isContactModalOpen,
        setIsContactModalOpen,
        burstSignal,
        triggerBurst,
        toast,
        showToast,
        saraRequest,
        askSara,
        copyEmail
      }}
    >
      {children}
    </EngagementContext.Provider>
  );
};

export const useEngagement = () => {
  const ctx = useContext(EngagementContext);
  if (!ctx) {
    throw new Error("useEngagement must be used within EngagementProvider");
  }
  return ctx;
};

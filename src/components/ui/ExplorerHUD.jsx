import React from "react";
import { useEngagement } from "../../context/EngagementContext";

/**
 * Clean floating toast notification bar (e.g., email copied, persona switched, message sent).
 */
const ExplorerHUD = () => {
  const { toast } = useEngagement();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        top: "88px",
        right: "20px",
        zIndex: 1090,
        padding: "10px 18px",
        borderRadius: "14px",
        background: "rgba(9, 13, 22, 0.92)",
        backdropFilter: "blur(16px)",
        border:
          toast.accent === "gold"
            ? "1px solid rgba(245, 158, 11, 0.65)"
            : "1px solid rgba(16, 185, 129, 0.55)",
        boxShadow:
          toast.accent === "gold"
            ? "0 10px 30px rgba(245, 158, 11, 0.25)"
            : "0 10px 30px rgba(16, 185, 129, 0.22)",
        color: "#F8FAFC",
        fontSize: "0.84rem",
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        maxWidth: "340px"
      }}
    >
      <i
        className={`bi ${toast.accent === "gold" ? "bi-stars text-warning" : "bi-cpu text-primary"}`}
      ></i>
      <span>{toast.message}</span>
    </div>
  );
};

export default ExplorerHUD;

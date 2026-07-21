import React from "react";

export default function GlassCard({ children, className = "", style = {} }) {
  return (
    <div
      className={className}
      style={{
        background: "rgba(255,255,255,0.65)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.6)",
        borderRadius: "20px",
        boxShadow:
          "0 8px 30px rgba(79,70,229,0.08), 0 2px 8px rgba(15,23,42,0.04)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

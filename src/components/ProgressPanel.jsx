import React from "react";
import { COLORS } from "../data/constants";
import GlassCard from "./GlassCard";
import ProgressRing from "./ProgressRing";

function StatRow({ label, value, color }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 14px",
        borderRadius: 12,
        background: "rgba(148,163,184,0.08)",
      }}
    >
      <span style={{ fontSize: 13.5, color: "#64748B", fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: 16, fontWeight: 700, color }}>{value}</span>
    </div>
  );
}

export default function ProgressPanel({ total, completed, remaining, percent }) {
  return (
    <div className="progress-panel">
      <GlassCard style={{ padding: 28 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#1E293B" }}>
          Your Progress
        </h3>
        <div style={{ display: "flex", justifyContent: "center", margin: "24px 0" }}>
          <ProgressRing percent={percent} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <StatRow label="Total Tasks" value={total} color="#1E293B" />
          <StatRow label="Completed" value={completed} color="#16A34A" />
          <StatRow label="Remaining" value={remaining} color={COLORS.primary} />
        </div>
      </GlassCard>

      <GlassCard
        style={{
          padding: 24,
          marginTop: 24,
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
          border: "none",
        }}
      >
        <p style={{ margin: 0, color: "#fff", fontSize: 14, fontWeight: 500, lineHeight: 1.6 }}>
          "Productivity isn't about doing more — it's about doing what matters, calmly."
        </p>
      </GlassCard>
    </div>
  );
}

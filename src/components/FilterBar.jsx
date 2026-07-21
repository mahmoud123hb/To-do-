import React from "react";
import { FILTERS, COLORS } from "../data/constants";

export default function FilterBar({ activeFilter, onChange }) {
  return (
    <div className="filter-bar">
      {FILTERS.map((f) => {
        const active = activeFilter === f.key;
        return (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className="pill-btn filter-pill"
            style={{
              color: active ? "#fff" : "#475569",
              background: active
                ? `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`
                : "rgba(255,255,255,0.7)",
              boxShadow: active
                ? "0 6px 16px rgba(79,70,229,0.3)"
                : "0 2px 6px rgba(15,23,42,0.04)",
            }}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}

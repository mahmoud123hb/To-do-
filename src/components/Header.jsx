import React from "react";
import { Bell, UserCircle2, Sparkles } from "lucide-react";
import { COLORS } from "../data/constants";
import { getTodayLabel, iconButtonStyle } from "../utils/helpers";

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-logo">
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 16px rgba(79,70,229,0.35)",
            flexShrink: 0,
          }}
        >
          <Sparkles size={22} color="#fff" strokeWidth={2.2} />
        </div>
        <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em" }}>
          My Tasks
        </span>
      </div>

      <div className="header-actions">
        <span className="header-date">
          {getTodayLabel()}
        </span>
        <button className="icon-btn" style={iconButtonStyle} aria-label="Notifications">
          <Bell size={19} color="#475569" />
        </button>
        <button className="icon-btn" style={iconButtonStyle} aria-label="Profile">
          <UserCircle2 size={22} color="#475569" />
        </button>
      </div>
    </header>
  );
}

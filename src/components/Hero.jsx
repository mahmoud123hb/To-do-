import React from "react";
import { COLORS } from "../data/constants";

export default function Hero() {
  return (
    <section className="hero-section">
      <h1
        className="hero-title"
        style={{
          background: `linear-gradient(135deg, #1E293B, ${COLORS.primary})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Stay Organized, Stay Productive
      </h1>
      <p className="hero-subtitle">
        A calm, focused space to plan your day — one task at a time.
      </p>
    </section>
  );
}

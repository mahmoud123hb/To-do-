import React, { useState } from "react";
import { Plus, Calendar } from "lucide-react";
import { CATEGORIES, PRIORITIES, PRIORITY_STYLES, COLORS } from "../data/constants";
import { fieldStyle } from "../utils/helpers";
import GlassCard from "./GlassCard";

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");

  function handleSubmit() {
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      description: description.trim(),
      category,
      dueDate,
      priority,
    });
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("Medium");
  }

  return (
    <GlassCard style={{ padding: 28, marginBottom: 32 }}>
      <div style={{ display: "flex", gap: 14, marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Add a new task..."
          style={{
            flex: 1,
            fontSize: 16,
            fontWeight: 500,
            padding: "14px 18px",
            borderRadius: 14,
            border: "1px solid #E2E8F0",
            background: "rgba(255,255,255,0.8)",
            outline: "none",
          }}
        />
      </div>

      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add a short description (optional)"
        style={{
          width: "100%",
          fontSize: 14,
          padding: "12px 16px",
          borderRadius: 12,
          border: "1px solid #E2E8F0",
          background: "rgba(255,255,255,0.8)",
          outline: "none",
          marginBottom: 18,
        }}
      />

      <div className="task-form-fields">
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={fieldStyle}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <div style={{ position: "relative" }}>
          <Calendar size={16} color="#94A3B8" style={{ position: "absolute", left: 14, top: 12 }} />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={{ ...fieldStyle, paddingLeft: 38 }}
          />
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {PRIORITIES.map((p) => {
            const active = priority === p;
            const s = PRIORITY_STYLES[p];
            return (
              <button
                key={p}
                onClick={() => setPriority(p)}
                className="pill-btn"
                style={{
                  padding: "9px 16px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                  border: active ? `1.5px solid ${s.dot}` : "1.5px solid #E2E8F0",
                  background: active ? s.bg : "#fff",
                  color: active ? s.text : "#64748B",
                  cursor: "pointer",
                }}
              >
                {p}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleSubmit}
          className="add-btn task-form-btn"
          style={{
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
            boxShadow: "0 6px 18px rgba(79,70,229,0.3)",
          }}
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>
    </GlassCard>
  );
}

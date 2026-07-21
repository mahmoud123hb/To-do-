import React, { useState } from "react";
import { Pencil, Trash2, Calendar, Check, Save, X } from "lucide-react";
import { CATEGORIES, PRIORITIES, PRIORITY_STYLES, COLORS } from "../data/constants";
import { formatDate, iconButtonStyle, fieldStyle } from "../utils/helpers";
import GlassCard from "./GlassCard";
import PriorityBadge from "./PriorityBadge";

export default function TaskCard({ task, onToggle, onDelete, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task);

  function startEdit() {
    setDraft(task);
    setIsEditing(true);
  }

  function handleSave() {
    onSave(draft);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraft(task);
    setIsEditing(false);
  }

  return (
    <GlassCard className="task-card" style={{ padding: 20 }}>
      {isEditing ? (
        /* ---------- EDIT MODE ---------- */
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            style={{ ...fieldStyle, width: "100%", fontWeight: 600 }}
          />
          <input
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            style={{ ...fieldStyle, width: "100%" }}
          />
          <div className="edit-fields-row">
            <select
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              style={fieldStyle}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={draft.dueDate}
              onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
              style={fieldStyle}
            />
            <div style={{ display: "flex", gap: 8 }}>
              {PRIORITIES.map((p) => {
                const active = draft.priority === p;
                const s = PRIORITY_STYLES[p];
                return (
                  <button
                    key={p}
                    onClick={() => setDraft({ ...draft, priority: p })}
                    style={{
                      padding: "8px 14px",
                      borderRadius: 999,
                      fontSize: 12,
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

            <div className="edit-actions">
              <button
                onClick={handleSave}
                className="icon-btn"
                style={{
                  ...iconButtonStyle,
                  background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
                }}
                aria-label="Save"
              >
                <Save size={16} color="#fff" />
              </button>
              <button onClick={handleCancel} className="icon-btn" style={iconButtonStyle} aria-label="Cancel">
                <X size={16} color="#475569" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ---------- VIEW MODE ---------- */
        <div className="task-view-row">
          <div
            onClick={() => onToggle(task.id)}
            className="checkbox-circle"
            style={{
              marginTop: 2,
              width: 24,
              height: 24,
              borderRadius: "50%",
              flexShrink: 0,
              border: task.completed ? "none" : "2px solid #CBD5E1",
              background: task.completed
                ? `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`
                : "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {task.completed && <Check size={14} color="#fff" strokeWidth={3} />}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: task.completed ? "#94A3B8" : "#1E293B",
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.title}
            </div>
            {task.description && (
              <div style={{ fontSize: 13.5, color: "#64748B", marginTop: 4 }}>
                {task.description}
              </div>
            )}
            <div className="task-meta">
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: COLORS.primary,
                  background: "rgba(79,70,229,0.08)",
                  padding: "3px 10px",
                  borderRadius: 999,
                }}
              >
                {task.category}
              </span>
              <span style={{ fontSize: 12.5, color: "#94A3B8", display: "flex", alignItems: "center", gap: 5 }}>
                <Calendar size={13} />
                {formatDate(task.dueDate)}
              </span>
              <PriorityBadge priority={task.priority} />
            </div>
          </div>

          <div className="task-actions">
            <button onClick={startEdit} className="icon-btn" style={iconButtonStyle} aria-label="Edit task">
              <Pencil size={16} color="#475569" />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="icon-btn"
              style={{ ...iconButtonStyle, background: "rgba(239,68,68,0.08)" }}
              aria-label="Delete task"
            >
              <Trash2 size={16} color="#EF4444" />
            </button>
          </div>
        </div>
      )}
    </GlassCard>
  );
}

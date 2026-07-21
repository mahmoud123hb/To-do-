import React from "react";
import GlassCard from "./GlassCard";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onToggle, onDelete, onSave }) {
  if (tasks.length === 0) {
    return (
      <GlassCard style={{ padding: 40, textAlign: "center", color: "#94A3B8" }}>
        No tasks here. Add one above to get started.
      </GlassCard>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onSave={onSave}
        />
      ))}
    </div>
  );
}

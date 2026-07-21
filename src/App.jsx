import React, { useState, useMemo } from "react";
import "./styles/global.css";

import { COLORS, INITIAL_TASKS } from "./data/constants";

import Header from "./components/Header";
import Hero from "./components/Hero";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import ProgressPanel from "./components/ProgressPanel";

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [filter, setFilter] = useState("all");

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter((t) => !t.completed);
      case "completed":
        return tasks.filter((t) => t.completed);
      case "high":
        return tasks.filter((t) => t.priority === "High");
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const remaining = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  function handleAddTask(newTask) {
    setTasks((prev) => [{ id: Date.now(), completed: false, ...newTask }, ...prev]);
  }

  function handleToggle(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function handleSave(updatedTask) {
    setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background:
          `radial-gradient(circle at 10% 0%, rgba(79,70,229,0.10), transparent 40%),` +
          `radial-gradient(circle at 90% 10%, rgba(124,58,237,0.10), transparent 40%),` +
          `radial-gradient(circle at 50% 100%, rgba(6,182,212,0.08), transparent 45%),` +
          `${COLORS.bg}`,
        color: "#1E293B",
        padding: "0 0 80px 0",
      }}
    >
      <Header />
      <Hero />

      <main className="app-main">
        <div>
          <TaskForm onAddTask={handleAddTask} />
          <FilterBar activeFilter={filter} onChange={setFilter} />
          <TaskList
            tasks={filteredTasks}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onSave={handleSave}
          />
        </div>

        <ProgressPanel
          total={total}
          completed={completed}
          remaining={remaining}
          percent={percent}
        />
      </main>
    </div>
  );
}
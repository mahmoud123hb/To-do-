export const COLORS = {
  primary: "#4F46E5",
  secondary: "#7C3AED",
  accent: "#06B6D4",
  bg: "#F8FAFC",
};

export const PRIORITY_STYLES = {
  Low: { bg: "#DCFCE7", text: "#15803D", dot: "#22C55E" },
  Medium: { bg: "#FFEDD5", text: "#C2410C", dot: "#F97316" },
  High: { bg: "#FEE2E2", text: "#B91C1C", dot: "#EF4444" },
};

export const CATEGORIES = ["Work", "Personal", "Health", "Learning", "Errands"];

export const PRIORITIES = ["Low", "Medium", "High"];

export const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
  { key: "high", label: "High Priority" },
];

export const INITIAL_TASKS = [
  {
    id: 1,
    title: "Design system audit",
    description: "Review spacing, color tokens and typography scale.",
    category: "Work",
    dueDate: "2026-07-24",
    priority: "High",
    completed: false,
  },
  {
    id: 2,
    title: "Morning run",
    description: "5km around the park before breakfast.",
    category: "Health",
    dueDate: "2026-07-21",
    priority: "Low",
    completed: true,
  },
  {
    id: 3,
    title: "Read 'Atomic Habits' — ch. 4",
    description: "Take notes on habit stacking.",
    category: "Learning",
    dueDate: "2026-07-22",
    priority: "Medium",
    completed: false,
  },
  {
    id: 4,
    title: "Pay electricity bill",
    description: "Due before the end of the week.",
    category: "Errands",
    dueDate: "2026-07-23",
    priority: "Medium",
    completed: false,
  },
];

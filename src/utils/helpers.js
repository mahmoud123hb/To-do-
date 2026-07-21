export function formatDate(dateStr) {
  if (!dateStr) return "No due date";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getTodayLabel() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export const iconButtonStyle = {
  width: 38,
  height: 38,
  borderRadius: 12,
  border: "none",
  background: "rgba(79,70,229,0.08)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
};

export const fieldStyle = {
  padding: "11px 16px",
  borderRadius: 12,
  border: "1px solid #E2E8F0",
  background: "rgba(255,255,255,0.85)",
  fontSize: 13.5,
  fontWeight: 500,
  color: "#334155",
  outline: "none",
};

"use client";

interface ProgressProps {
  current: number;
  total: number;
}

export default function Progress({ current, total }: ProgressProps) {
  return (
    <div
      className="flex items-center justify-center"
      style={{
        color: "rgba(255,255,255,0.4)",
        fontSize: "13px",
        fontWeight: 500,
        letterSpacing: "0.08em",
      }}
    >
      <span style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>
        {String(current).padStart(2, "0")}
      </span>
      <span className="mx-3" style={{ color: "rgba(255,255,255,0.2)" }}>
        —
      </span>
      <span>{String(total).padStart(2, "0")}</span>
    </div>
  );
}

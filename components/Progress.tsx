import React from "react";

type ProgressProps = {
  value: number; // 0..100
};

export default function Progress({ value }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="progress">
      <div
        className="progress-bar transition-all"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}


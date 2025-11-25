"use client";
import React from "react";

type Notification = {
  id: string;
  title: string;
  message?: string;
  tone?: "info" | "success" | "warning" | "danger";
};

export default function NotificationCenter() {
  const [items, setItems] = React.useState<Notification[]>([]);
  const add = React.useCallback((n: Omit<Notification, "id">) => {
    const id = Math.random().toString(36).slice(2, 9);
    setItems((prev) => [...prev, { id, ...n }]);
    setTimeout(() => {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }, 4000);
  }, []);

  // expose adder via window for simple demo hooks
  React.useEffect(() => {
    // @ts-ignore
    window.hamuzaNotify = add;
  }, [add]);

  const toneToClasses = (tone: Notification["tone"]) => {
    switch (tone) {
      case "success":
        return "bg-emerald-600 text-white";
      case "warning":
        return "bg-amber-500 text-black";
      case "danger":
        return "bg-rose-600 text-white";
      default:
        return "bg-brand-600 text-white";
    }
  };

  return (
    <div className="fixed top-4 left-4 z-50 space-y-2 rtl:left-auto rtl:right-4">
      {items.map((n) => (
        <div
          key={n.id}
          className={[
            "rounded-xl px-4 py-3 shadow-lg animate-slide-in",
            toneToClasses(n.tone)
          ].join(" ")}
        >
          <div className="font-bold">{n.title}</div>
          {n.message && <div className="text-sm opacity-90">{n.message}</div>}
        </div>
      ))}
    </div>
  );
}


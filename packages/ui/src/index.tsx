import React from "react";

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-slate-200">
      {children}
    </span>
  );
}

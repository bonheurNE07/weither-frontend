"use client";

import { ModeToggle } from "./theme-toggler";
import Link from "next/link";
import { useState, useEffect } from "react";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export const NavBar = () => {
    const now = useClock();
    const dateStr = now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
    const timeStr = now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <header className="w-full h-14 border-b border-gray-300 dark:border-gray-800/30 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-lg tracking-tight text-gray-800 dark:text-gray-100 font-[Inter]">
          Weither System
        </span>
      </div>
      <div className="flex items-center gap-4">
        <div className="font-medium text-xs">{dateStr}</div>
        <div className="font-medium text-xs text-blue-800">{timeStr}</div>
      </div>
      <div className="flex items-center gap-4">
        <ModeToggle />
      </div>
    </header>
  );
};





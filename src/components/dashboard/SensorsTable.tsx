"use client";
import React from "react";
import useSWR from "swr";
import { Thermometer, Droplet, Wind } from "lucide-react";

const fetcher = (url: string) => fetch(url).then(r => r.json());

function IconFor(name: string) {
  const n = (name || "").toLowerCase();
  if (n.includes("temp")) return <Thermometer />;
  if (n.includes("humidity") || n.includes("droplet")) return <Droplet />;
  return <Wind />;
}

export default function SensorsTable() {
  const { data } = useSWR("/api/sensors", fetcher, { refreshInterval: 5000 });

  if (!data) return <div>Loading sensors...</div>;

  return (
    <div className="space-y-2">
      {data.map((s: any) => (
        <div key={s.name} className="flex items-center justify-between gap-2 border-b last:border-b-0 pb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded flex items-center justify-center bg-muted">
              {IconFor(s.icon || s.name)}
            </div>
            <div>
              <div className="font-medium">{s.name}</div>
              <div className="text-sm text-muted-foreground">{s.date} {s.time}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold">{s.lastReading} <span className="text-sm font-normal">{s.unit}</span></div>
            <div className="text-sm text-muted-foreground">{s.status || "OK"}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

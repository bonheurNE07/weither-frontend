"use client";
import React from "react";
import useSWR from "swr";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function SensorChart({ sensorKey, unit }: { sensorKey: string; unit: string }) {
  // Map sensorKey to API path
  const map: Record<string,string> = {
    temp: "/api/sensor/temp",
    humidity: "/api/sensor/humidity",
    gaz: "/api/sensor/gaz",
    brightness: "/api/sensor/brightness",
    rain: "/api/sensor/rain",
    wind: "/api/sensor/wind",
  };

  const api = map[sensorKey] || "/api/sensor/temp";
  const { data, isLoading } = useSWR(api, fetcher, { refreshInterval: 4000 });

  // data expected: array of { ts: '2025-08-01T12:00:00Z', value: number }
  const series = Array.isArray(data) ? data.map((d:any) => ({ ...d, label: new Date(d.ts).toLocaleTimeString() })) : [];

  return (
    <div style={{ width: "100%", height: 320 }}>
      {isLoading && <div className="text-sm text-muted-foreground">Loading...</div>}
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series}>
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.2}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" opacity={0.08}/>
          <XAxis dataKey="label" tick={{fontSize:12}}/>
          <YAxis tick={{fontSize:12}} unit={unit}/>
          <Tooltip formatter={(value:any) => [`${value} ${unit}`, "Value"]} />
          <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="url(#areaGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

"use client";
import React from "react";
import useSWR from "swr";
import { Thermometer, Droplet, CloudRain, Sun, Wind } from "lucide-react";
import { useSensors } from "@/src/hooks/useSensors";


function Card({ title, value, unit, onClick, Icon }: any) {
  return (
    <button onClick={onClick} className="bg-surface rounded-md p-4 flex-1 text-left hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">{title}</div>
          <div className="text-2xl font-semibold">{value} <span className="text-sm font-normal">{unit}</span></div>
        </div>
        <div className="opacity-80"><Icon /></div>
      </div>
    </button>
  );
}

export default function SensorCards({ selected, onSelect, types }: any) {
  // we request a summary endpoint that returns lastReading for main sensors
  const { data: data, isLoading: dataLoading } = useSensors()
  console.log(data);

  const cards = [
    { key: "temp", title: "Temperature", unit: "°C", Icon: Thermometer, readKey: "temperature" },
    { key: "humidity", title: "Humidity", unit: "%", Icon: Droplet, readKey: "humidity" },
    { key: "gaz", title: "CO₂", unit: "ppm", Icon: Wind, readKey: "gaz" },
    { key: "brightness", title: "Brightness", unit: "lux", Icon: Sun, readKey: "brightness" },
    { key: "rain", title: "Rain", unit: "mm", Icon: CloudRain, readKey: "rain" },
  ];

  // Map data into a quick lookup
  const lookup = new Map<string, any>();
    if (Array.isArray(data)) {
      for (const s of data) lookup.set((s.key || "").toLowerCase(), s);
    }


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map(c => (
        <Card
          key={c.key}
          title={c.title}
          unit={c.unit}
          Icon={c.Icon}
          value={
            // try to find matching sensor or show loading
            lookup.get(c.readKey) ? lookup.get(c.readKey).lastReading : "—"
          }
          onClick={() => onSelect(c.key)}
        />
      ))}
    </div>
  );
}

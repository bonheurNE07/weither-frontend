// src/services/sensorService.ts
export type Sensor = {
  id: string;
  name: string;
  icon?: string;
  lastReading?: number | null;
  unit?: string;
};

export async function fetchSensors(): Promise<Sensor[]> {
  const res = await fetch("/api/sensors", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load sensors");
  const json = await res.json();
  return json.sensors as Sensor[];
}

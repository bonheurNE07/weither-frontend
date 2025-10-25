"use client";
import React, { useState } from "react";
import SensorCards from "./SensorCards";
import SensorChart from "./SensorChart";
import SensorsTable from "./SensorsTable";
import { DataTable } from "./SensorsOverviewTable";
import { SensorsType, columns } from "./SensorsOverviewTableColumns";

const SENSOR_TYPES = [
  { key: "temp", label: "Temperature", unit: "°C" },
  { key: "humidity", label: "Humidity", unit: "%" },
  { key: "gaz", label: "CO₂", unit: "ppm" },
  { key: "brightness", label: "LDR", unit: "lux" },
  { key: "rain", label: "Rain", unit: "mm" },
  { key: "wind", label: "Wind", unit: "m/s" },
];

export default function DashboardWidgets() {
  const [selected, setSelected] = useState<string>("temp");

  return (
    <div className="space-y-6">
      {/* Top cards */}
      <SensorCards selected={selected} onSelect={setSelected} types={SENSOR_TYPES} />

      {/* Chart + sensor selector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface rounded-md p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-medium">Sensor — <span className="capitalize">{SENSOR_TYPES.find(s => s.key === selected)?.label}</span></h2>
            <div>
              <label className="mr-2 text-sm">Sensor:</label>
              <select
                className="bg-transparent border rounded px-2 py-1 text-sm"
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
              >
                {SENSOR_TYPES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
              </select>
            </div>
          </div>

          <SensorChart sensorKey={selected} unit={SENSOR_TYPES.find(s => s.key === selected)?.unit || ""} />
        </div>

        {/* Right column: details table */}
        <div className="bg-surface rounded-md p-4">
          <h3 className="text-md font-medium mb-2">Sensors Overview</h3>
          <SensorsTable />
        </div>
      </div>
       {/* <DataTable columns={columns} data={...} />       */}
    </div>
  );
}

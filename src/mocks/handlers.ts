// src/mocks/handlers.ts
import { http, HttpResponse } from "msw";

/**
 * Each sensor time series is an array of { ts, value }
 * - ts ISO string
 * - value numeric
 */

function nowMinusMinutes(mins:number) {
  return new Date(Date.now() - mins * 60_000).toISOString();
}

const makeSeries = (startVal:number, variance:number, points=30) => {
  // produce points back from now, spaced by 5 minutes
  const arr = [];
  for (let i = points - 1; i >= 0; i--) {
    const ts = new Date(Date.now() - i * 5 * 60_000).toISOString();
    const jitter = (Math.random() - 0.5) * variance;
    arr.push({ ts, value: Math.round((startVal + jitter) * 10) / 10 });
  }
  return arr;
};

export const handlers = [
  http.get("/api/previsions", () => {
    return HttpResponse.json({
      forecast: [
        { date: "2025-09-01", rainChance: 12, tempHigh: 28, tempLow: 19 },
        { date: "2025-09-02", rainChance: 45, tempHigh: 24, tempLow: 18 },
        { date: "2025-09-03", rainChance: 5, tempHigh: 30, tempLow: 20 },
      ],
      summary: { message: "Short term forecast loaded", generatedAt: new Date().toISOString() }
    });
  }),

  http.get("/api/sensor/brightness", () => {
    return HttpResponse.json(makeSeries(340, 80, 50).map((p:any) => ({ ts: p.ts, value: Math.max(0, Math.round(p.value)) })));
  }),

  http.get("/api/sensor/gaz", () => {
    // CO2 ppm values typical range 400-2000
    return HttpResponse.json(makeSeries(420, 80, 50).map((p:any) => ({ ts: p.ts, value: Math.round(p.value) })));
  }),

  http.get("/api/sensor/rain", () => {
    // rainfall intensity (mm) or binary measurement — here produce small values
    return HttpResponse.json(makeSeries(0.4, 1.2, 50).map((p:any) => ({ ts: p.ts, value: Math.round(p.value * 10) / 10 })));
  }),

  http.get("/api/sensor/wind", () => {
    // wind speed m/s
    return HttpResponse.json(makeSeries(3.5, 2.5, 50).map((p:any) => ({ ts: p.ts, value: Math.round(p.value * 10) / 10 })));
  }),

  http.get("/api/sensor/humidity", () => {
    return HttpResponse.json(makeSeries(56, 8, 50).map((p:any) => ({ ts: p.ts, value: Math.round(p.value) })));
  }),

  http.get("/api/sensor/temp", () => {
    return HttpResponse.json(makeSeries(24.5, 2.5, 50).map((p:any) => ({ ts: p.ts, value: Math.round(p.value * 10) / 10 })));
  }),

  http.get("/api/sensors", () => {
    return HttpResponse.json([
      { date: '2025-08-01', time: '12:00', name: "Roof Temp", key: "temperature", icon: "thermometer", lastReading: 24.5, unit: "°C", status: "OK" },
      { date: '2025-08-03', time: '12:00', name: "Greenhouse Humidity", key: "humidity", icon: "droplet", lastReading: 58, unit: "%", status: "OK" },
      { date: '2025-08-05', time: '12:00', name: "CO2 Sensor", key: "gaz", icon: "wind", lastReading: 412, unit: "ppm", status: "OK" },
      { date: '2025-08-05', time: '12:00', name: "LDR (Brightness)", key: "brightness", icon: "sun", lastReading: 360, unit: "lux", status: "OK" },
      { date: '2025-08-05', time: '12:00', name: "Rain Gauge", key: "rain", icon: "cloud-rain", lastReading: 0.2, unit: "mm", status: "OK" },
      { date: '2025-08-05', time: '12:00', name: "Wind Speed", key: "wind", icon: "wind", lastReading: 3.4, unit: "m/s", status: "OK" },
    ]);
  }),

  // src/mocks/handlers.ts  (append below your existing handlers)
  http.get("/api/sensors/realtime", () => {
    // Build one fresh series for each sensor and return its last point
    const tempSeries = makeSeries(24.5, 2.5, 50);
    const humSeries = makeSeries(56, 8, 50);
    const gazSeries = makeSeries(420, 80, 50);
    const brightSeries = makeSeries(340, 80, 50);
    const rainSeries = makeSeries(0.4, 1.2, 50);
    const windSeries = makeSeries(3.5, 2.5, 50);

    const latest = [
      { key: "temp", name: "Roof Temp", unit: "°C", value: tempSeries[tempSeries.length - 1].value, ts: tempSeries[tempSeries.length - 1].ts, status: "OK" },
      { key: "humidity", name: "Greenhouse Humidity", unit: "%", value: humSeries[humSeries.length - 1].value, ts: humSeries[humSeries.length - 1].ts, status: "OK" },
      { key: "gaz", name: "CO2 Sensor", unit: "ppm", value: gazSeries[gazSeries.length - 1].value, ts: gazSeries[gazSeries.length - 1].ts, status: "OK" },
      { key: "brightness", name: "LDR Brightness", unit: "lux", value: brightSeries[brightSeries.length - 1].value, ts: brightSeries[brightSeries.length - 1].ts, status: "OK" },
      { key: "rain", name: "Rain Gauge", unit: "mm", value: rainSeries[rainSeries.length - 1].value, ts: rainSeries[rainSeries.length - 1].ts, status: "OK" },
      { key: "wind", name: "Wind Speed", unit: "m/s", value: windSeries[windSeries.length - 1].value, ts: windSeries[windSeries.length - 1].ts, status: "OK" },
    ];

    return HttpResponse.json(latest);
  }),

];


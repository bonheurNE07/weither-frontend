// app/sensors/[type]/page.tsx
import React from "react";
type Props = { params: { type: string } };

export default async function SensorPage({ params }: Props) {
  const type = params.type.toLowerCase();
  // validate allowed types
  if (!["temperature","humidity","rain"].includes(type)) {
    return <div>Sensor not found</div>;
  }
  
  return (
    <main className="p-4">
      <h1 className="text-2xl font-semibold capitalize">{type} sensor</h1>
    </main>
  );
}

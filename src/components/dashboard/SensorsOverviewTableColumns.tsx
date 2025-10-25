"use client"

import { ColumnDef } from "@tanstack/react-table"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type SensorsType = {
  id: string
  temp: number
  humidity: number
  gaz: number
  brightness: number
  rain: number
  wind: number
}

export const columns: ColumnDef<SensorsType>[] = [
  {
    accessorKey: "temp",
    header: "Temperature",
  },
  {
    accessorKey: "humidity",
    header: "Humidity",
  },
  {
    accessorKey: "gaz",
    header: "Gaz",
  },
  {
    accessorKey: "brightness",
    header: "Brightness",
  },
  {
    accessorKey: "rain",
    header: "Rain",
  },
  {
    accessorKey: "wind",
    header: "Wind",
  },
]
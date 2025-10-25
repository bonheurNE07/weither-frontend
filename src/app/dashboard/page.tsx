// app/dashboard/page.tsx
import React from "react";
import MainLayout from "@/src/components/layout";
import DashboardClient from "@/src/components/dashboard/DashboardClient"; // client child

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="w-full p-6">
        <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
        <DashboardClient />
      </div>
    </MainLayout>
  );
}

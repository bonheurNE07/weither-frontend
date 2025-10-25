// e.g. src/app/dashboard/page.tsx (or wherever your page lives)
import React from "react";
import MainLayout from "@/src/components/layout";

export default function PrevisionPage() {
  return (
    <MainLayout>
      <div className="w-full flex items-center justify-start gap-2 md:gap-4 p-6">
        Previsions
      </div>
    </MainLayout>
  );
}

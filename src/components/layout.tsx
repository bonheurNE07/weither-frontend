import { cookies } from "next/headers"
import { NavBar } from "./navbar";
import { Footer } from "./footer";
import { SidebarProvider } from "@/src/components/ui/sidebar"
import { AppSidebar } from "@/src/components/app-sidebar"
import { InitMSW } from "../app/msw-init";

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true"

  return (
    <div className="h-screen flex flex-col">
      <div className="flex flex-1 overflow-hidden min-h-[calc(100vh-56px)]">
        <SidebarProvider defaultOpen={defaultOpen}>
          <AppSidebar />
          <div className="flex-1 overflow-y-auto">
            <main className="flex-1 p-4 lg:p-0 overflow-y-auto">
              <NavBar />
              <InitMSW />
              {children}
            </main>
          </div>
        </SidebarProvider> 
      </div>
      <Footer />
    </div>
    
  )
}
"use client";

import Link from "next/link";
import { TrendingUpDown, Home, Thermometer, Dam, CloudRain } from "lucide-react"
import { SidebarTrigger } from "@/src/components/ui/sidebar"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/src/components/ui/sidebar"
import { useState, useEffect } from "react"

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Prevision",
    url: "/prevision",
    icon: TrendingUpDown,
  },
  {
    title: "Temperature",
    url: "sensors/temperature",
    icon: Thermometer,
  },
  {
    title: "Humidity",
    url: "sensors/humidity",
    icon: Dam,
  },
  {
    title: "Rain",
    url: "sensors/rain",
    icon: CloudRain,
  },
]

export function AppSidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const handleToggle = () => setIsOpen((prev) => !prev);

  return (
    <Sidebar collapsible="icon" className="">
      <SidebarContent>
        {/* HEADER */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem key={"Weither App"}>
                    <SidebarTrigger onClick={handleToggle} />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          
          <SidebarGroupContent>
            <SidebarMenu>
              {items.slice(0,2).map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link
                    key={item.title}
                    href={item.url}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Sensors</SidebarGroupLabel>
          
          <SidebarGroupContent>
            <SidebarMenu>
              {items.slice(2).map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link
                    key={item.title}
                    href={item.url}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Heart, Wand2, CalendarClock, Settings, Bot } from "lucide-react"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <div className="flex items-center justify-center p-2 rounded-lg bg-primary">
              <Heart className="text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold font-headline">Sweet Nudge</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/generate"}
                tooltip="Generate"
              >
                <Link href="/generate">
                  <Wand2 />
                  <span>Generate</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/favorites"}
                tooltip="Favorites"
              >
                <Link href="/favorites">
                  <Heart />
                  <span>Favorites</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/scheduled"}
                tooltip="Scheduled"
              >
                <Link href="/scheduled">
                  <CalendarClock />
                  <span>Scheduled</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/preferences"}
                tooltip="Preferences"
              >
                <Link href="/preferences">
                  <Settings />
                  <span>Preferences</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex items-center h-12 px-4 bg-background/80 backdrop-blur-sm md:hidden">
          <SidebarTrigger />
          <div className="flex items-center gap-2 ml-4">
             <Heart className="w-6 h-6 text-primary" />
             <h1 className="text-lg font-semibold font-headline">Sweet Nudge</h1>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
           {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

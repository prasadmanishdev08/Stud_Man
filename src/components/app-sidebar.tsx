"use client"

import * as React from "react"
import {
  BookOpen,
  Briefcase,
  Command,
  LayoutDashboard,
  Send,
  Settings2,
  SquareTerminal,
  CheckSquare,
  Calendar,
  Mail,
  Share2,
  ScanSearch,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signout } from "@/actions/auth"
import { ModeToggle } from "@/components/mode-toggle"
import { NavUser } from "@/components/nav-user"

export function AppSidebar({ user }: { user: any }) {
  const pathname = usePathname()

  const navMain = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Academics",
      url: "/dashboard/academics",
      icon: BookOpen,
    },
    {
      title: "Tech Profile",
      url: "/dashboard/tech",
      icon: SquareTerminal,
    },
    {
      title: "Social Profile",
      url: "/dashboard/socials",
      icon: Share2,
    },
    {
      title: "Jobs & Internships",
      url: "/dashboard/jobs",
      icon: Briefcase,
    },
    {
      title: "Tasks & To-Do",
      url: "/dashboard/tasks",
      icon: CheckSquare,
    },
    {
      title: "Calendar",
      url: "/dashboard/calendar",
      icon: Calendar,
    },
    {
      title: "Mail (Gmail)",
      url: "/dashboard/mail",
      icon: Mail,
    },
    {
      title: "C_Vibe",
      url: "/dashboard/cvibe",
      icon: ScanSearch,
    },
  ]

  const navSecondary = [
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings2,
    },
    {
      title: "Feedback",
      url: "#",
      icon: Send,
    },
  ]

  return (
    <Sidebar collapsible="icon" suppressHydrationWarning>
      <SidebarHeader>
        <div className="flex items-center justify-between gap-2 px-2 py-1">
          <div className="flex items-center gap-2">
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <Command className="size-4" suppressHydrationWarning />
            </div>
            <div className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
              <span className="truncate font-bold font-funky text-xl tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">StudMan</span>
              <span className="truncate text-xs text-muted-foreground font-medium uppercase tracking-wider">AI Manager</span>
            </div>
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <ModeToggle />
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="gap-0 hidden md:flex">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-widest text-muted-foreground/50 font-bold mb-2 pt-4">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {navMain.map((item) => {
                const isActive = pathname === item.url || (item.url !== '/dashboard' && pathname.startsWith(item.url))
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                      className={`
                            h-12 px-4 transition-all duration-300 font-funky tracking-wide
                            hover:scale-105 hover:bg-white/5
                            data-[active=true]:bg-gradient-to-r data-[active=true]:from-electric-blue/20 data-[active=true]:to-transparent 
                            data-[active=true]:text-electric-blue data-[active=true]:border-l-4 data-[active=true]:border-electric-blue
                            data-[active=true]:shadow-[0_0_20px_rgba(68,162,218,0.1)]
                        `}
                    >
                      <Link href={item.url} className="flex items-center gap-3">
                        <item.icon suppressHydrationWarning className={`!w-5 !h-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'opacity-70 group-hover:opacity-100'}`} />
                        <span className="text-base font-medium">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              {navSecondary.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild size="sm">
                    <a href={item.url}>
                      <item.icon suppressHydrationWarning />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

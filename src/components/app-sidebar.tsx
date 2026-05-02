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
  useSidebar,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signout } from "@/actions/auth"
import { ModeToggle } from "@/components/mode-toggle"
import { NavUser } from "@/components/nav-user"

export function AppSidebar({ user }: { user: any }) {
  const pathname = usePathname()
  const { setOpen, setOpenMobile, isMobile } = useSidebar()

  const navMain = [
    {
      title: "CorePrime",
      url: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "BookBeat",
      url: "/dashboard/academics",
      icon: BookOpen,
    },
    {
      title: "SkillSink",
      url: "/dashboard/tech",
      icon: SquareTerminal,
    },
    {
      title: "CrewNet",
      url: "/dashboard/socials",
      icon: Share2,
    },
    {
      title: "Socio",
      url: "/dashboard/social-space",
      icon: Send,
    },
    {
      title: "HireHub",
      url: "/dashboard/jobs",
      icon: Briefcase,
    },
    {
      title: "teXsus",
      url: "/dashboard/tasks",
      icon: CheckSquare,
    },
    {
      title: "ChronoX",
      url: "/dashboard/calendar",
      icon: Calendar,
    },
    {
      title: "Unibox+",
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
      url: "/dashboard/feedback",
      icon: Send,
    },
  ]
  return (
    <Sidebar collapsible="icon" suppressHydrationWarning>
      <SidebarHeader className="pt-1 pb-0">
        <style dangerouslySetInnerHTML={{__html: `
            @keyframes neon-breathe {
              0%, 100% { transform: translateY(0) scale(1); filter: drop-shadow(0 0 15px rgba(68,162,218,0.4)) brightness(1); opacity: 0.9; }
              50% { transform: translateY(-8px) scale(1.35); filter: drop-shadow(0 0 60px rgba(68,162,218,1)) drop-shadow(0 0 25px rgba(68,162,218,0.8)) brightness(1.4); opacity: 1; }
            }
            .animate-logo { animation: neon-breathe 4s infinite ease-in-out; }
        `}} />
        <div className="flex flex-col items-center justify-center min-h-[135px] w-full -mt-2">
            <img 
                src="/logo.png" 
                alt="StudMan Logo" 
                className="w-24 h-24 object-contain group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:h-10 transition-all animate-logo" 
                suppressHydrationWarning 
            />
        </div>
      </SidebarHeader>
      <SidebarContent className="gap-0 -mt-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sm uppercase tracking-widest text-muted-foreground/50 font-bold mb-2 pt-4">Menu</SidebarGroupLabel>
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
                        <item.icon suppressHydrationWarning className={`!w-6 !h-6 transition-transform duration-300 ${isActive ? 'scale-110' : 'opacity-70 group-hover:opacity-100'}`} />
                        <span className="text-2xl font-medium pt-1">{item.title}</span>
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
                  <SidebarMenuButton asChild className="h-10">
                    <a href={item.url} className="flex items-center gap-3 px-2">
                      <item.icon suppressHydrationWarning className="!w-5 !h-5" />
                      <span className="text-xl pt-1">{item.title}</span>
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

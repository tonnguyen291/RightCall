"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  BarChart, 
  ListTodo, 
  Map, 
  UserSquare2, 
  UsersRound, 
  BellRing,
  FileBarChart,
  Settings,
  ShieldAlert,
  Activity,
  Briefcase,
  Monitor
} from "lucide-react"

import { cn } from "@/lib/utils"

const navigation = [
  { name: "Mission Control", href: "/mission-control", icon: Monitor },
  { name: "Overview Dashboard", href: "/", icon: BarChart },
  { name: "Live Priority Queue", href: "/live", icon: ListTodo },
  { name: "Fleet Map", href: "/map", icon: Map },
  { name: "Smart Match", href: "/match", icon: Briefcase },
  { name: "Driver Intelligence", href: "/drivers", icon: UsersRound },
  { name: "Alerts & Interventions", href: "/alerts", icon: BellRing },
  { name: "Reports", href: "/reports", icon: FileBarChart },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col border-r bg-card/50 backdrop-blur-xl">
      <div className="flex h-16 items-center px-6 border-b border-border/50">
        <div className="flex items-center gap-2 text-primary font-bold tracking-tighter text-xl">
          <Activity className="h-6 w-6" />
          <span>RightCall OS</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="flex flex-col gap-1 px-4">
          <div className="text-xs font-semibold text-muted-foreground mb-2 px-2 uppercase tracking-wider">
            Menu
          </div>
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors relative",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -mt-3 h-6 w-1 rounded-r-md bg-primary" />
                )}
                <item.icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground")} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="mt-8">
          <nav className="flex flex-col gap-1 px-4">
            <div className="text-xs font-semibold text-muted-foreground mb-2 px-2 uppercase tracking-wider">
              Administration
            </div>
            <Link
              href="/portal"
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors",
                pathname === "/portal" && "bg-primary/10 text-primary"
              )}
            >
              <UserSquare2 className="h-4 w-4" />
              Driver Portal
            </Link>
            <Link
              href="/settings"
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors",
                pathname === "/settings" && "bg-primary/10 text-primary"
              )}
            >
              <Settings className="h-4 w-4" />
              Settings
            </Link>
            <Link
              href="/admin"
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors",
                pathname === "/admin" && "bg-primary/10 text-primary"
              )}
            >
              <ShieldAlert className="h-4 w-4" />
              Admin Console
            </Link>
          </nav>
        </div>
      </div>
      
      <div className="border-t border-border/50 p-4">
        <div className="flex items-center gap-3 rounded-lg border border-border/50 bg-background/50 p-3 shadow-sm">
          <div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
            AD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">Alice Dispatch</span>
            <span className="text-xs text-muted-foreground">Apex Logistics</span>
          </div>
        </div>
      </div>
    </div>
  )
}

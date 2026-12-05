"use client"

import { Input } from "@/components/ui/input"
import { Bell, Search, Satellite, Wifi } from "lucide-react"

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card/30 px-6 backdrop-blur-sm">
      <div className="flex items-center gap-4 w-96">
        <div className="relative w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search drivers, trucks, loads..."
            className="w-full bg-background/50 pl-9 border-border/50 focus-visible:ring-primary/50"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        
        {/* Telemetry Status */}
        <div className="flex items-center gap-4 text-sm bg-background/50 px-3 py-1.5 rounded-md border border-border/50">
          <div className="flex items-center gap-2 text-emerald-500">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider">LIVE</span>
          </div>
          <div className="w-px h-4 bg-border"></div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Satellite className="h-3.5 w-3.5" />
            <span className="text-xs">ELD Sync</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Wifi className="h-3.5 w-3.5" />
            <span className="text-xs">Phone Sync</span>
          </div>
        </div>

        {/* Notifications */}
        <button className="relative rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
        </button>
      </div>
    </header>
  )
}

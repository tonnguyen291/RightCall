"use client"

import { Card } from "@/components/ui/card"
import { Map as MapIcon, Maximize, Filter, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FleetMapPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Map Toolbar */}
      <div className="flex items-center justify-between px-6 py-4 border-b bg-card/30 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <MapIcon className="w-5 h-5 text-primary" />
            Live Fleet Map
          </h1>
          <div className="h-4 w-px bg-border"></div>
          <div className="text-sm text-muted-foreground">
            Tracking 42/50 vehicles
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button variant="outline" size="sm">
            <Maximize className="w-4 h-4 mr-2" />
            Fullscreen
          </Button>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-[#0a0a0c] overflow-hidden group">
        
        {/* Abstract Map Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        {/* Simulated Route Lines */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M 100 200 Q 300 100 500 400 T 900 300" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary/20 stroke-dasharray hover:text-primary transition-colors" />
          <path d="M 200 600 Q 400 300 800 500" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground/20 stroke-dasharray" />
        </svg>

        {/* Simulated Truck Markers */}
        <div className="absolute top-[180px] left-[100px] flex flex-col items-center animate-pulse">
           <div className="bg-emerald-500/20 p-2 rounded-full">
              <div className="w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0a0a0c]" />
           </div>
        </div>

        <div className="absolute top-[250px] left-[400px] flex flex-col items-center">
           <div className="bg-amber-500/20 p-2 rounded-full">
              <div className="w-3 h-3 bg-amber-500 rounded-full border-2 border-[#0a0a0c]" />
           </div>
           <Card className="absolute top-8 w-48 p-3 shadow-lg border-amber-500/30 bg-background/90 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="text-xs font-bold text-amber-500 mb-1">ALERT TIER</div>
              <div className="font-semibold text-sm">TRK-814</div>
              <div className="text-xs text-muted-foreground flex items-center mt-1">
                <Navigation className="w-3 h-3 mr-1" />
                65 mph • I-80 W
              </div>
           </Card>
        </div>

        <div className="absolute top-[380px] left-[500px] flex flex-col items-center">
           <div className="bg-destructive/20 p-2 rounded-full cursor-pointer hover:scale-125 transition-transform z-10">
              <div className="w-3 h-3 bg-destructive rounded-full border-2 border-[#0a0a0c] shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
           </div>
           {/* Tooltip always visible for critical for mockup */}
           <Card className="absolute top-8 w-48 p-3 shadow-lg border-destructive bg-background/95 backdrop-blur z-20">
              <div className="text-xs font-bold text-destructive mb-1 animate-pulse">CRITICAL RISK</div>
              <div className="font-semibold text-sm">TRK-502</div>
              <div className="text-[10px] text-muted-foreground mt-1">
                James Wilson
              </div>
              <div className="mt-2 text-xs border-t border-border/50 pt-2 text-destructive/90">
                High Speed Variance
              </div>
           </Card>
        </div>

      </div>
    </div>
  )
}

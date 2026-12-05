"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Phone, FileText, MapPin, Clock, Trophy, ShieldCheck, Activity } from "lucide-react"

// ---- DATA & TYPES ---- //
type RiskTier = "CRITICAL" | "ALERT" | "MONITOR" | "SAFE"

const getTierColor = (tier: RiskTier) => {
  switch(tier) {
    case "CRITICAL": return "text-destructive"
    case "ALERT": return "text-amber-500"
    case "MONITOR": return "text-blue-500"
    case "SAFE": return "text-emerald-500"
  }
}

const getTierDot = (tier: RiskTier) => {
  switch(tier) {
    case "CRITICAL": return <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span></span>
    case "ALERT": return <span className="h-2.5 w-2.5 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
    case "MONITOR": return <span className="h-2.5 w-2.5 bg-blue-500 rounded-full"></span>
    case "SAFE": return <span className="h-2.5 w-2.5 bg-emerald-500 rounded-full"></span>
  }
}

// Unified Data Structure
const initialUnifiedDrivers = [
  { 
    id: "1", 
    name: "James Wilson", 
    truckId: "TRK-502", 
    location: "I-80 W (MM 241)", 
    hosRemainingMinutes: 45,
    liveTier: "CRITICAL" as RiskTier, 
    liveScore: 88, 
    liveReasons: ["Fatigue Proxies High", "High Speed Variance"], 
    intelComposite: 81, 
    intelTrend: "-1", 
    intelStatus: "Review", 
    intelBadges: [],
    lastAlertDate: "10:42 AM",
    lastAlertAction: "Call Made",
    lastAlertOutcome: "Improved",
    lastUpdatedMs: Date.now() - 15000
  },
  { 
    id: "2", 
    name: "Marcus Johnson", 
    truckId: "TRK-814", 
    location: "US-287 N", 
    hosRemainingMinutes: 210,
    liveTier: "ALERT" as RiskTier, 
    liveScore: 72, 
    liveReasons: ["Harsh braking x3"], 
    intelComposite: 67, 
    intelTrend: "-8", 
    intelStatus: "At Risk", 
    intelBadges: [],
    lastAlertDate: "Yesterday",
    lastAlertAction: "Call",
    lastAlertOutcome: "Disputed",
    lastUpdatedMs: Date.now() - 42000
  },
  { 
    id: "3", 
    name: "Sarah Miller", 
    truckId: "TRK-294", 
    location: "I-70 E Denver", 
    hosRemainingMinutes: 340,
    liveTier: "MONITOR" as RiskTier, 
    liveScore: 45, 
    liveReasons: ["Weather advisory: Snow"], 
    intelComposite: 96, 
    intelTrend: "+2", 
    intelStatus: "Active", 
    intelBadges: ["30 Safe Days"],
    lastAlertDate: "09:15 AM",
    lastAlertAction: "Message",
    lastAlertOutcome: "Not Required",
    lastUpdatedMs: Date.now() - 120000
  },
  { 
    id: "4", 
    name: "Elena Rodriguez", 
    truckId: "TRK-105", 
    location: "I-35 S Dallas", 
    hosRemainingMinutes: 410,
    liveTier: "SAFE" as RiskTier, 
    liveScore: 12, 
    liveReasons: [], 
    intelComposite: 98, 
    intelTrend: "0", 
    intelStatus: "Active", 
    intelBadges: ["Perfect Week"],
    lastAlertDate: "N/A",
    lastAlertAction: "",
    lastAlertOutcome: "",
    lastUpdatedMs: Date.now() - 600000
  },
]

export default function MissionControlPage() {
  const [drivers, setDrivers] = useState(initialUnifiedDrivers)

  useEffect(() => {
    const timer = setInterval(() => {
      setDrivers(prev => {
        return [...prev].map(d => {
          if (Math.random() > 0.7 && d.liveTier !== "SAFE") {
            return {
              ...d,
              liveScore: Math.min(100, Math.max(0, d.liveScore + (Math.random() * 8 - 4))),
              lastUpdatedMs: Date.now()
            }
          }
          return d
        }).sort((a,b) => b.liveScore - a.liveScore)
      })
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="p-8 h-[calc(100vh-4rem)] flex flex-col gap-8 max-w-[1800px] mx-auto">
      
      {/* Header */}
      <div className="shrink-0 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mission Control</h1>
          <p className="text-sm text-muted-foreground mt-1">Unified telematics command center.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card px-3 py-1.5 rounded-full border border-border/40">
             <Activity className="w-4 h-4 text-emerald-500" />
             Live Processing Active
          </div>
          <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 shadow-sm py-1">
             <ShieldCheck className="w-3.5 h-3.5 mr-1" />
             47 Drivers Safe
          </Badge>
        </div>
      </div>

      {/* Unified Table Pane */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-auto p-0 border border-border/40 rounded-xl bg-card/40 shadow-sm">
          <Table className="relative min-w-[1200px]">
             
            <TableHeader className="bg-card/95 backdrop-blur sticky top-0 z-20">
              <TableRow className="border-b-border/40 hover:bg-transparent">
                <TableHead className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-muted-foreground w-[240px]">Driver</TableHead>
                <TableHead className="py-4 px-6 font-medium text-xs uppercase tracking-wider text-muted-foreground w-[180px]">Location & HOS</TableHead>
                <TableHead className="py-4 font-medium text-xs uppercase tracking-wider w-[240px]">
                  <div className="flex items-center gap-2 text-foreground">
                    Live Priority Queue
                    <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-destructive"></span></span>
                  </div>
                </TableHead>
                <TableHead className="py-4 font-medium text-xs uppercase tracking-wider text-muted-foreground w-[200px]">Analytics Trend</TableHead>
                <TableHead className="py-4 font-medium text-xs uppercase tracking-wider text-muted-foreground w-[220px]">Last Intervention</TableHead>
                <TableHead className="py-4 text-right pr-6 font-medium text-xs uppercase tracking-wider text-muted-foreground w-[160px]">Action</TableHead>
              </TableRow>
            </TableHeader>
            
            <TableBody>
              <AnimatePresence>
                {drivers.map((driver) => (
                  <TableRow key={driver.id} className={`group hover:bg-muted/30 transition-colors border-b-border/40 ${driver.liveTier === "CRITICAL" ? "bg-destructive/[0.02] hover:bg-destructive/[0.04]" : ""}`}>
                    
                    {/* DRIVER INFO */}
                    <TableCell className="py-4 px-6 align-middle">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-9 w-9 border border-border/50 shadow-sm">
                          <AvatarFallback className="bg-background text-xs text-muted-foreground font-medium">{driver.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex flex-col gap-0.5">
                          <div className="font-semibold text-sm whitespace-nowrap truncate">{driver.name}</div>
                          <div className="text-xs font-mono text-muted-foreground/80 whitespace-nowrap">{driver.truckId}</div>
                        </div>
                      </div>
                    </TableCell>

                    {/* LOCATION & HOS */}
                    <TableCell className="py-4 px-6 align-middle text-muted-foreground">
                      <div className="flex flex-col gap-1.5 min-w-0">
                          <div className="flex items-center gap-1.5 text-xs whitespace-nowrap truncate">
                            <MapPin className="w-3.5 h-3.5 shrink-0 opacity-70"/> {driver.location}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs whitespace-nowrap">
                            <Clock className="w-3.5 h-3.5 shrink-0 opacity-70"/> {Math.floor(driver.hosRemainingMinutes/60)}h {driver.hosRemainingMinutes%60}m Rem.
                          </div>
                      </div>
                    </TableCell>

                    {/* LIVE PRIORITY */}
                    <TableCell className="py-4 align-middle">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2.5 shrink-0 w-16">
                          {getTierDot(driver.liveTier)}
                          <span className={`text-xl font-bold font-mono tracking-tight ${getTierColor(driver.liveTier)}`}>
                            {driver.liveScore.toFixed(0)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col gap-1">
                          <div className="flex items-center gap-2 text-xs">
                             <span className={`font-semibold uppercase tracking-wider text-[10px] ${getTierColor(driver.liveTier)}`}>{driver.liveTier}</span>
                             {driver.liveTier !== "SAFE" && (
                               <span className="text-[10px] text-muted-foreground opacity-70">
                                 {Math.floor((Date.now() - driver.lastUpdatedMs) / 1000)}s ago
                               </span>
                             )}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                             {driver.liveReasons.length > 0 ? driver.liveReasons.join(" • ") : <span className="opacity-70">Operating Safely</span>}
                          </div>
                        </div>
                      </div>
                    </TableCell>

                    {/* DRIVER INTEL COMPOSITE */}
                    <TableCell className="py-4 align-middle">
                       <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 shrink-0">
                               <span className="font-mono text-base font-medium">{driver.intelComposite}</span>
                               <span className={`text-xs font-semibold ${driver.intelTrend.startsWith('+') ? 'text-emerald-500' : driver.intelTrend.startsWith('-') ? 'text-destructive' : 'text-muted-foreground'}`}>
                                 {driver.intelTrend}
                               </span>
                          </div>
                          
                          <div className="flex items-center gap-1.5 hidden lg:flex">
                             {driver.intelBadges.length > 0 ? (
                               <Badge variant="secondary" className="bg-primary/[0.03] text-primary border-primary/20 text-[10px] font-normal hover:bg-primary/[0.05]">
                                  <Trophy className="w-3 h-3 mr-1.5 opacity-70" /> {driver.intelBadges[0]}
                               </Badge>
                             ) : (
                               <span className="text-[11px] text-muted-foreground/50">No badges</span>
                             )}
                          </div>
                       </div>
                    </TableCell>

                    {/* RECENT ALERTS */}
                    <TableCell className="py-4 align-middle">
                       {driver.lastAlertDate !== "N/A" ? (
                         <div className="flex items-center gap-3">
                           <div className="flex flex-col gap-0.5">
                             <span className="text-xs font-medium text-foreground/80">{driver.lastAlertAction}</span>
                             <span className="text-[10px] text-muted-foreground">{driver.lastAlertDate}</span>
                           </div>
                           <div className="h-6 w-px bg-border/50"></div>
                           <span className={`text-[11px] font-medium ${driver.lastAlertOutcome === "Improved" ? "text-emerald-500" : driver.lastAlertOutcome === "Disputed" ? "text-destructive" : "text-muted-foreground"}`}>
                             {driver.lastAlertOutcome}
                           </span>
                         </div>
                       ) : (
                         <span className="text-xs text-muted-foreground/50 italic">No history</span>
                       )}
                    </TableCell>

                    {/* ACTIONS */}
                    <TableCell className="py-4 pr-6 text-right align-middle">
                        <div className="flex items-center justify-end gap-2 outline-none">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                            <FileText className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant={driver.liveTier === "CRITICAL" ? "destructive" : "secondary"} className={`h-8 px-4 text-xs font-medium transition-all ${driver.liveTier === "CRITICAL" ? "shadow-[0_0_12px_rgba(239,68,68,0.4)]" : "hover:bg-primary hover:text-primary-foreground"}`}>
                            <Phone className="w-3.5 h-3.5 mr-2" /> Call
                          </Button>
                        </div>
                    </TableCell>
                  </TableRow>
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </div>
      </div>

    </div>
  )
}


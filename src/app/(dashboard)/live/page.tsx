"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, FileText, MapPin, Clock, AlertTriangle, ShieldCheck, Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock seed data integration
type RiskTier = "CRITICAL" | "ALERT" | "MONITOR" | "SAFE"

interface PriorityDriver {
  id: string
  name: string
  truckId: string
  location: string
  tier: RiskTier
  score: number // 0-100
  confidence: number
  reasons: string[]
  hosRemainingMinutes: number
  lastUpdatedMs: number
}

// Generate some mock drivers
const initialDrivers: PriorityDriver[] = [
  {
    id: "1",
    name: "James Wilson",
    truckId: "TRK-502",
    location: "I-80 W (MM 241)",
    tier: "CRITICAL",
    score: 88,
    confidence: 94,
    reasons: ["Fatigue Proxies High", "High Speed Variance", "Following distance violation"],
    hosRemainingMinutes: 45,
    lastUpdatedMs: Date.now() - 15000
  },
  {
    id: "2",
    name: "Marcus Johnson",
    truckId: "TRK-814",
    location: "US-287 N",
    tier: "ALERT",
    score: 72,
    confidence: 88,
    reasons: ["Harsh braking x3", "Phone screen active"],
    hosRemainingMinutes: 210,
    lastUpdatedMs: Date.now() - 42000
  },
  {
    id: "3",
    name: "Sarah Miller",
    truckId: "TRK-294",
    location: "I-70 E near Denver",
    tier: "MONITOR",
    score: 45,
    confidence: 76,
    reasons: ["Weather advisory: Snow", "Minor speed variance"],
    hosRemainingMinutes: 340,
    lastUpdatedMs: Date.now() - 120000
  },
  {
    id: "4",
    name: "Robert Boyd",
    truckId: "TRK-1A4",
    location: "I-40 W",
    tier: "MONITOR",
    score: 35,
    confidence: 85,
    reasons: ["Route deviation flag"],
    hosRemainingMinutes: 510,
    lastUpdatedMs: Date.now() - 320000
  }
]

export default function LivePriorityQueue() {
  const [drivers, setDrivers] = useState<PriorityDriver[]>(initialDrivers)
  const [searchQuery, setSearchQuery] = useState("")
  
  // Simulate realtime shuffling
  useEffect(() => {
    const timer = setInterval(() => {
      setDrivers(prev => {
        // Randomly bump scores and re-sort
        return [...prev].map(d => {
          if (Math.random() > 0.8) {
            return {
              ...d,
              score: Math.min(100, Math.max(0, d.score + (Math.random() * 10 - 5))),
              lastUpdatedMs: Date.now()
            }
          }
          return d
        }).sort((a,b) => b.score - a.score)
      })
    }, 5000)
    
    return () => clearInterval(timer)
  }, [])

  const filteredDrivers = drivers.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.truckId.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getTierColor = (tier: RiskTier) => {
    switch(tier) {
      case "CRITICAL": return "text-destructive border-destructive"
      case "ALERT": return "text-amber-500 border-amber-500"
      case "MONITOR": return "text-blue-500 border-blue-500"
      case "SAFE": return "text-emerald-500 border-emerald-500"
    }
  }

  const getTierBadge = (tier: RiskTier) => {
    switch(tier) {
      case "CRITICAL": return <Badge variant="destructive" className="animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]">CRITICAL</Badge>
      case "ALERT": return <Badge variant="outline" className="text-amber-500 border-amber-500 bg-amber-500/10">ALERT</Badge>
      case "MONITOR": return <Badge variant="outline" className="text-blue-500 border-blue-500 bg-blue-500/10">MONITOR</Badge>
      case "SAFE": return <Badge variant="outline" className="text-emerald-500 border-emerald-500 bg-emerald-500/10">SAFE</Badge>
    }
  }

  return (
    <div className="p-8 max-w-7xl mx-auto h-[calc(100vh-4rem)] flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            Live Priority Queue
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </h1>
          <p className="text-muted-foreground">Telematics processed 12ms ago. Ranked by risk model v2.4.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Filter list..." 
              className="pl-9 w-64 bg-card/50" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-4 pb-12">
        <AnimatePresence>
          {filteredDrivers.map((driver) => (
            <motion.div
              layout
              key={driver.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <Card className={`border-l-4 overflow-hidden shadow-sm ${
                driver.tier === "CRITICAL" ? "border-l-destructive bg-destructive/5" :
                driver.tier === "ALERT" ? "border-l-amber-500 bg-amber-500/5" :
                driver.tier === "MONITOR" ? "border-l-blue-500" :
                "border-l-emerald-500"
              }`}>
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row items-stretch">
                    
                    {/* Driver Profile Section */}
                    <div className="p-5 flex-1 min-w-[280px] border-r border-border/50">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10 border border-border">
                            <AvatarFallback>{driver.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold">{driver.name}</h3>
                            <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
                              {driver.truckId} • {getTierBadge(driver.tier)}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 mt-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {driver.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          HOS Rem: <span className="font-medium text-foreground">{Math.floor(driver.hosRemainingMinutes / 60)}h {driver.hosRemainingMinutes % 60}m</span>
                        </div>
                      </div>
                    </div>

                    {/* Risk Model Specs */}
                    <div className="p-5 flex-[2] bg-background/30 flex flex-col justify-center">
                       <div className="flex items-center gap-8 mb-4 border-b border-border/50 pb-4">
                          <div>
                            <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Risk Score</div>
                            <div className={`text-4xl font-black font-mono tracking-tighter ${getTierColor(driver.tier)}`}>
                              {driver.score.toFixed(0)}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Confidence</div>
                            <div className="text-lg font-bold font-mono text-muted-foreground">
                              {driver.confidence}%
                            </div>
                          </div>
                          <div className="items-center gap-1 hidden lg:flex">
                            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground italic">Updated {Math.floor((Date.now() - driver.lastUpdatedMs) / 1000)}s ago</span>
                          </div>
                       </div>
                       
                       <div className="flex flex-wrap gap-2">
                         {driver.reasons.map((r, i) => (
                           <Badge key={i} variant="secondary" className="bg-secondary/50 font-normal">
                             {r}
                           </Badge>
                         ))}
                       </div>
                    </div>

                    {/* Actions Menu */}
                    <div className="p-5 flex flex-col justify-center gap-3 w-48 shrink-0 bg-background/50 border-l border-border/50">
                      <Button className={`w-full group ${driver.tier === "CRITICAL" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : ""}`}>
                        <Phone className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                        Call Now
                      </Button>
                      <Button variant="outline" className="w-full text-muted-foreground hover:text-foreground">
                        <FileText className="mr-2 h-4 w-4" />
                        Details
                      </Button>
                    </div>

                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
        
        <div className="py-6 flex items-center gap-4 justify-center text-sm text-emerald-500 font-medium">
           <ShieldCheck className="w-5 h-5" />
           <span>47 drivers safely en route. No action needed.</span>
        </div>
      </div>
    </div>
  )
}

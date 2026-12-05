"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldCheck, Truck, Users, AlertTriangle, PhoneCall, Activity, CalendarDays, Percent } from "lucide-react"
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar } from "recharts"

const riskTrendData = [
  { time: "08:00", score: 65 },
  { time: "10:00", score: 58 },
  { time: "12:00", score: 72 },
  { time: "14:00", score: 85 },
  { time: "16:00", score: 62 },
  { time: "18:00", score: 55 },
]

const alertTierData = [
  { name: "CRITICAL", value: 12, fill: "#ef4444" },
  { name: "ALERT", value: 28, fill: "#f59e0b" },
  { name: "MONITOR", value: 45, fill: "#3b82f6" },
]

export default function OverviewDashboard() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-muted-foreground">
          Real-time fleet intelligence and intervention metrics.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 text-sm font-medium pb-2">
            <CardTitle className="text-sm font-medium">Active Trucks</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42/50</div>
            <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
               <Activity className="w-3 h-3"/> +2 from yesterday
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 text-sm font-medium pb-2">
            <CardTitle className="text-sm font-medium">Drivers At Risk</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">12</div>
            <p className="text-xs text-muted-foreground mt-1 text-destructive/80 font-medium">
               CRITICAL / ALERT tiers
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fleet Safety Score</CardTitle>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">86.4</div>
            <p className="text-xs text-muted-foreground mt-1 group cursor-pointer hover:text-foreground transition">
              Top 15% nationally
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 text-sm font-medium pb-2">
            <CardTitle className="text-sm font-medium">Calls Saved</CardTitle>
            <PhoneCall className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,410</div>
            <p className="text-xs text-muted-foreground mt-1">
               vs traditional dispatching
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 bg-gradient-to-b from-card/50 to-card/10">
          <CardHeader>
            <CardTitle>Fleet Risk Trend (Today)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskTrendData}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#ef4444" fillOpacity={1} fill="url(#colorRisk)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Alerts Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={alertTierData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} fontSize={12} width={70} />
                  <Tooltip 
                     cursor={{fill: 'transparent'}}
                     contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Priority Drivers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-card/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center font-bold font-mono text-sm border border-destructive/20 text-destructive shadow-sm shadow-destructive/10">
                      8{i}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Driver {i * 7}</div>
                      <div className="text-xs text-muted-foreground">TRK-10{i} • High Speed Variance</div>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end">
                     <span className="text-xs font-bold text-destructive px-2 py-1 bg-destructive/10 rounded-md">CRITICAL</span>
                     <span className="text-[10px] text-muted-foreground mt-1">1m ago</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Integration Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg bg-card/30">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <div className="font-medium text-sm">Motive ELD API</div>
                </div>
                <div className="text-xs text-muted-foreground">12ms latency</div>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg bg-card/30">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <div className="font-medium text-sm">Driver iOS App</div>
                </div>
                <div className="text-xs text-muted-foreground">45 online</div>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg bg-card/30">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <div className="font-medium text-sm">Risk Inference Engine</div>
                </div>
                <div className="text-xs text-muted-foreground">GPU Active</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

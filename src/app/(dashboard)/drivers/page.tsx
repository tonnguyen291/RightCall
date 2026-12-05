"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Trophy } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const drivers = [
  { id: "1", name: "Sarah Miller", truck: "TRK-294", safety: 98, reliability: 95, composite: 96, trend: "+2", status: "Active", badges: ["30 Safe Days"] },
  { id: "2", name: "David Chen", truck: "TRK-912", safety: 92, reliability: 88, composite: 90, trend: "+5", status: "Active", badges: ["Fast Improver"] },
  { id: "3", name: "James Wilson", truck: "TRK-502", safety: 82, reliability: 80, composite: 81, trend: "-1", status: "Under Review", badges: [] },
  { id: "4", name: "Marcus Johnson", truck: "TRK-814", safety: 65, reliability: 70, composite: 67, trend: "-8", status: "At Risk", badges: [] },
  { id: "5", name: "Elena Rodriguez", truck: "TRK-105", safety: 99, reliability: 98, composite: 98, trend: "0", status: "Active", badges: ["Top Performer", "Perfect Week"] },
]

export default function DriversPage() {
  const [search, setSearch] = useState("")

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Driver Intelligence</h1>
          <p className="text-muted-foreground">Comprehensive behavioral and performance indexing.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4 border rounded-xl p-4 bg-card/30">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-semibold uppercase">Total Drivers</p>
          <p className="text-2xl font-bold">50</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-semibold uppercase">Top Performers</p>
          <p className="text-2xl font-bold text-emerald-500">14</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-semibold uppercase">At Risk</p>
          <p className="text-2xl font-bold text-destructive">4</p>
        </div>
        <div className="space-y-1 flex items-center">
            <Button variant="default" className="w-full">
              Run Batch Coaching
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Driver Directory</CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search driver by name..." 
              className="pl-9 bg-background/50" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Driver</TableHead>
                <TableHead>Truck</TableHead>
                <TableHead>Safety</TableHead>
                <TableHead>Reliability</TableHead>
                <TableHead>Composite Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Recognitions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {drivers.filter(d => d.name.toLowerCase().includes(search.toLowerCase())).map((driver) => (
                <TableRow key={driver.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">{driver.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <span className="font-semibold">{driver.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-muted-foreground">{driver.truck}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       {driver.safety}
                       {driver.safety >= 90 && <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 px-1 py-0 h-5">Top</Badge>}
                    </div>
                  </TableCell>
                  <TableCell>{driver.reliability}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 font-mono font-bold">
                       {driver.composite}
                       <span className={`text-xs ${driver.trend.startsWith('+') ? 'text-emerald-500' : driver.trend.startsWith('-') ? 'text-destructive' : 'text-muted-foreground'}`}>
                         {driver.trend}
                       </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      driver.status === "Active" ? "border-emerald-500 text-emerald-500" :
                      driver.status === "At Risk" ? "border-destructive text-destructive" :
                      "border-amber-500 text-amber-500"
                    }>
                      {driver.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {driver.badges.map(b => (
                         <div key={b} className="flex items-center text-[10px] text-primary border border-primary/20 px-1.5 py-0.5 rounded-full bg-primary/5 whitespace-nowrap">
                            <Trophy className="w-3 h-3 mr-1" />
                            {b}
                         </div>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

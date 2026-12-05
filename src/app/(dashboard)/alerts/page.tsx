"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const interventions = [
  { id: "1", date: "Today, 10:42 AM", driver: "James Wilson", tier: "CRITICAL", score: 88, reason: "High Speed Variance", dispatcher: "Alice D.", action: "Call Made", outcome: "Improved", sla: true },
  { id: "2", date: "Today, 09:15 AM", driver: "Sarah Miller", tier: "ALERT", score: 72, reason: "Harsh Braking", dispatcher: "Alice D.", action: "Message Sent", outcome: "Not Required", sla: true },
  { id: "3", date: "Yesterday, 14:30 PM", driver: "Robert Boyd", tier: "MONITOR", score: 65, reason: "Phone Distraction", dispatcher: "Auto", action: "System Log", outcome: "Improved", sla: true },
  { id: "4", date: "Yesterday, 11:20 AM", driver: "Marcus Johnson", tier: "CRITICAL", score: 92, reason: "Fatigue + Swerving", dispatcher: "Bob Safety", action: "Call Made", outcome: "Disputed", sla: false },
]

export default function AlertsInterventionsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Alerts & Interventions</h1>
          <p className="text-muted-foreground">Historical log of systemic alerts and human actions taken.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Trigger Reason</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Dispatcher</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Outcome</TableHead>
                <TableHead>SLA Met</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {interventions.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="text-muted-foreground font-medium text-xs">{inv.date}</TableCell>
                  <TableCell className="font-semibold">{inv.driver}</TableCell>
                  <TableCell>{inv.reason}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       <span className="font-mono">{inv.score}</span>
                       <Badge variant="outline" className={
                          inv.tier === "CRITICAL" ? "border-destructive text-destructive" :
                          inv.tier === "ALERT" ? "border-amber-500 text-amber-500" :
                          "border-blue-500 text-blue-500"
                       }>{inv.tier}</Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{inv.dispatcher}</TableCell>
                  <TableCell>
                     <Badge variant="secondary">{inv.action}</Badge>
                  </TableCell>
                  <TableCell>
                     <span className={inv.outcome === "Improved" ? "text-emerald-500 font-medium text-sm" : 
                                      inv.outcome === "Disputed" ? "text-destructive font-medium text-sm" : 
                                      "text-muted-foreground text-sm"}>
                       {inv.outcome}
                     </span>
                  </TableCell>
                  <TableCell>
                    {inv.sla ? (
                      <Badge variant="outline" className="border-emerald-500/50 text-emerald-500 bg-emerald-500/10">Yes</Badge>
                    ) : (
                      <Badge variant="outline" className="border-destructive/50 text-destructive bg-destructive/10">No</Badge>
                    )}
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

"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { FileBarChart } from "lucide-react"

export default function ReportsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">Executive analytics and performance reports.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="hover:border-primary/50 cursor-pointer transition">
          <CardHeader className="flex flex-row items-center gap-4">
             <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <FileBarChart className="w-5 h-5"/>
             </div>
             <CardTitle className="text-lg">Alert Precision Report</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground">Detailed breakdown of false positive rates vs intervention success over the last 30 days.</p>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 cursor-pointer transition">
          <CardHeader className="flex flex-row items-center gap-4">
             <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <FileBarChart className="w-5 h-5"/>
             </div>
             <CardTitle className="text-lg">Dispatcher SLA</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground">Response time matrix and average latency to intervention normalized by user.</p>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 cursor-pointer transition">
          <CardHeader className="flex flex-row items-center gap-4">
             <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <FileBarChart className="w-5 h-5"/>
             </div>
             <CardTitle className="text-lg">Incident Trend Analysis</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground">Harsh events reduction tracking and fuel waste correlative reports.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, User, Zap, AlertCircle } from "lucide-react"

export default function SmartMatchPage() {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(false)

  const handleMatch = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setResults(true)
    }, 1200)
  }

  const recommendations = [
    {
      name: "Marcus Johnson",
      score: 98,
      distance: "12 miles",
      deadhead: "12 miles",
      hosFit: true,
      safetyScore: 92,
      reliability: 96,
      reason: "Perfect HOS alignment. Extremely close proximity to pickup.",
      fatigueFit: true
    },
    {
      name: "Elena Rodriguez",
      score: 85,
      distance: "45 miles",
      deadhead: "45 miles",
      hosFit: true,
      safetyScore: 99,
      reliability: 98,
      reason: "High safety score offsets distance. Route familiarity is high.",
      fatigueFit: true
    },
    {
      name: "James Wilson",
      score: 64,
      distance: "8 miles",
      deadhead: "8 miles",
      hosFit: false,
      safetyScore: 82,
      reliability: 80,
      reason: "Close proximity, but HOS limits might require a break mid-route.",
      fatigueFit: false
    }
  ]

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-start">
      {/* Load Input Form */}
      <Card className="w-full md:w-[400px] shrink-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            New Load Assignment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleMatch}>
            <div className="space-y-2">
              <Label>Pickup Location</Label>
              <Input placeholder="City, State or ZIP" defaultValue="Chicago, IL" />
            </div>
            
            <div className="space-y-2">
              <Label>Delivery Location</Label>
              <Input placeholder="City, State or ZIP" defaultValue="Columbus, OH" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Pickup Date</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>Revenue ($)</Label>
                <Input type="number" placeholder="2500" defaultValue={2500} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Urgency</Label>
              <Select defaultValue="normal">
                <SelectTrigger>
                  <SelectValue placeholder="Select urgency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="high">High (Expedited)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Calculating Models..." : "Run Smart Match"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Results Section */}
      <div className="flex-1 w-full space-y-4">
        {results ? (
          <>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Top Recommendations</h2>
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <Card key={index} className={`border ${index === 0 ? "border-primary/50 shadow-[0_0_15px_rgba(var(--primary),0.1)]" : "border-border/50"} overflow-hidden`}>
                  <div className="flex flex-col md:flex-row">
                     {/* Score Box */}
                     <div className={`p-6 flex flex-col items-center justify-center shrink-0 w-32 border-r ${index === 0 ? "bg-primary/5 border-primary/20" : "bg-card/50"}`}>
                        <div className="text-xs text-muted-foreground uppercase font-semibold mb-1">Match</div>
                        <div className={`text-4xl font-black ${index === 0 ? "text-primary" : "text-muted-foreground"}`}>{rec.score}</div>
                     </div>

                     {/* Details */}
                     <div className="p-6 flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-lg">{rec.name}</span>
                            {index === 0 && <Badge className="bg-primary/20 text-primary hover:bg-primary/30">#1 Best Fit</Badge>}
                          </div>
                          <div className="flex gap-2">
                             <Button variant="outline" size="sm">Override...</Button>
                             <Button size="sm">Assign Load</Button>
                          </div>
                        </div>

                        <div className="text-sm text-muted-foreground mb-4">
                          {rec.reason}
                        </div>

                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                          <div className="flex items-center gap-2">
                             <span className="text-muted-foreground">Deadhead:</span>
                             <span className="font-semibold">{rec.deadhead}</span>
                          </div>
                          <div className="flex items-center gap-2">
                             <span className="text-muted-foreground">Safety:</span>
                             <span className="font-semibold text-emerald-500">{rec.safetyScore}</span>
                          </div>
                          <div className="flex items-center gap-2">
                             <span className="text-muted-foreground">HOS Fit:</span>
                             {rec.hosFit ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertCircle className="w-4 h-4 text-destructive" />}
                          </div>
                          <div className="flex items-center gap-2">
                             <span className="text-muted-foreground">Fatigue Proxy:</span>
                             {rec.fatigueFit ? <span className="text-emerald-500 font-semibold">Low</span> : <span className="text-destructive font-semibold">High</span>}
                          </div>
                        </div>
                     </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-muted-foreground border border-dashed rounded-xl border-border/50 bg-card/10">
            <User className="h-12 w-12 mb-4 opacity-20" />
            <p className="text-lg font-medium">No load details provided.</p>
            <p className="text-sm max-w-sm text-center mt-2">Enter the pickup and delivery specifications to the left to let the algorithm find the most optimal drivers.</p>
          </div>
        )}
      </div>
    </div>
  )
}

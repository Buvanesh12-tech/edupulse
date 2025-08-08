
"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { EmotionTrendChart } from "./emotion-trend-chart-mini"

export function EmotionStatusCard() {
  const predictionConfidence = 92;

  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Emotional Status</CardTitle>
        <CardDescription>Current state and recent trends.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">😊</span>
            <div>
              <p className="text-xl font-bold text-green-400">Calm</p>
              <p className="text-xs text-muted-foreground">Mood Indicator</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <p className="text-sm font-medium">Prediction Accuracy</p>
            <p className="text-sm font-medium text-primary">{predictionConfidence}%</p>
          </div>
          <Progress value={predictionConfidence} className="h-2" />
        </div>
        
        <div className="h-48">
            <EmotionTrendChart />
        </div>
      </CardContent>
    </Card>
  )
}


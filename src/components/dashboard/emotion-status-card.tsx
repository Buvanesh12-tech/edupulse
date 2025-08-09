
"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { EmotionTrendChart } from "./emotion-trend-chart-mini"
import { useAuth } from "@/hooks/use-auth"

const emotionMap: { [key: string]: { emoji: string; text: string; color: string } } = {
    Happy: { emoji: "😊", text: "Happy", color: "text-green-400" },
    Calm: { emoji: "😌", text: "Calm", color: "text-blue-400" },
    Anxious: { emoji: "😟", text: "Anxious", color: "text-yellow-400" },
    Sad: { emoji: "😢", text: "Sad", color: "text-purple-400" },
    Stressed: { emoji: "😫", text: "Stressed", color: "text-orange-400" },
    Angry: { emoji: "😡", text: "Angry", color: "text-red-400" },
    Neutral: { emoji: "😐", text: "Neutral", color: "text-gray-400" },
};


export function EmotionStatusCard() {
  const { userData } = useAuth();
  const predictionConfidence = 92;
  const currentEmotion = userData?.emotion || "Neutral";
  const emotionDetails = emotionMap[currentEmotion] || emotionMap.Neutral;

  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Emotional Status</CardTitle>
        <CardDescription>Current state and recent trends.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{emotionDetails.emoji}</span>
            <div>
              <p className={`text-xl font-bold ${emotionDetails.color}`}>{emotionDetails.text}</p>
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

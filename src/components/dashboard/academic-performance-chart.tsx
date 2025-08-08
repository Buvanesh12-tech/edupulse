"use client"
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { motion } from "framer-motion"

const data = [
  { subject: "Math", A: 80, fullMark: 100 },
  { subject: "Science", A: 90, fullMark: 100 },
  { subject: "History", A: 65, fullMark: 100 },
  { subject: "English", A: 85, fullMark: 100 },
  { subject: "Art", A: 75, fullMark: 100 },
]

export function AcademicPerformanceChart() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
    >
      <Card className="rounded-2xl shadow-lg border-border/20 backdrop-blur-sm bg-card/50">
        <CardHeader>
          <CardTitle>Academic Performance</CardTitle>
          <CardDescription>Scores across different subjects.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="subject" stroke="hsl(var(--muted-foreground))" />
              <Radar name="Score" dataKey="A" stroke="hsl(var(--accent))" fill="hsl(var(--accent))" fillOpacity={0.6} />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  )
}

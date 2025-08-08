"use client"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { motion } from "framer-motion"

const data = [
  { name: "Jan", emotion: 4 },
  { name: "Feb", emotion: 3 },
  { name: "Mar", emotion: 5 },
  { name: "Apr", emotion: 4 },
  { name: "May", emotion: 4.5 },
  { name: "Jun", emotion: 3.5 },
]

export function EmotionTrendChart() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Card className="rounded-2xl shadow-lg border-border/20 backdrop-blur-sm bg-card/50">
        <CardHeader>
          <CardTitle>Emotion Trend</CardTitle>
          <CardDescription>Emotion levels over the last 6 months (1: Low, 5: High).</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" domain={[1, 5]}/>
              <Tooltip
                cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
                contentStyle={{
                  background: "hsl(var(--background))",
                  borderColor: "hsl(var(--border))",
                  borderRadius: "1rem",
                }}
              />
              <Line type="monotone" dataKey="emotion" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  )
}

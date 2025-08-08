
"use client"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"

const data = [
  { name: "Mon", emotion: 4 },
  { name: "Tue", emotion: 3 },
  { name: "Wed", emotion: 5 },
  { name: "Thu", emotion: 4 },
  { name: "Fri", emotion: 4.5 },
  { name: "Sat", emotion: 3.5 },
  { name: "Sun", emotion: 4.2 },
]

export function EmotionTrendChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
        <XAxis 
            dataKey="name" 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
        />
        <YAxis 
            stroke="hsl(var(--muted-foreground))" 
            domain={[1, 5]} 
            fontSize={12}
            tickLine={false}
            axisLine={false}
        />
        <Tooltip
          cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
          contentStyle={{
            background: "hsl(var(--background) / 0.8)",
            borderColor: "hsl(var(--border))",
            borderRadius: "0.5rem",
            fontSize: "12px",
            backdropFilter: "blur(4px)",
          }}
        />
        <Line 
            type="monotone" 
            dataKey="emotion" 
            stroke="hsl(var(--primary))" 
            strokeWidth={2} 
            dot={{ r: 4, fill: "hsl(var(--primary))" }} 
            activeDot={{ r: 6, fill: "hsl(var(--primary))" }} />
      </LineChart>
    </ResponsiveContainer>
  )
}

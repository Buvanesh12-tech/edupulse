"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video } from "lucide-react";

export function ImageCheckInCard() {
  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Video /> Mood Check-in</CardTitle>
            <CardDescription>Analyze your facial expression to log your mood.</CardDescription>
        </CardHeader>
        <CardContent>
            <div>Image Check-In Card Placeholder</div>
        </CardContent>
    </Card>
  );
}

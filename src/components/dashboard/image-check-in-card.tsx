
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video } from "lucide-react";

export default function ImageCheckInCard() {
  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Video /> Mood Check-in</CardTitle>
            <CardDescription>Analyze your facial expression to log your mood.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col items-center justify-center h-32 bg-muted/50 rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground mb-4">
                    Image check-in is currently under development.
                </p>
                <Button disabled>
                    Check In
                </Button>
            </div>
        </CardContent>
    </Card>
  );
}

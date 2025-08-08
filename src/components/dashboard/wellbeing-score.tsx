
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress-ring";


export function WellbeingScore() {
    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6 flex items-center gap-6">
                <div>
                    <h3 className="font-semibold text-lg">Daily progress</h3>
                    <p className="text-muted-foreground">Keep improving the quality of your health</p>
                </div>
                <div className="relative">
                   <Progress value={80} size={100} strokeWidth={10} />
                   <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold">80%</span>
                   </div>
                </div>
            </CardContent>
        </Card>
    )
}

    
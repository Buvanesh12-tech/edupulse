
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export function CheckInCard() {
    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                    <Avatar className="w-12 h-12">
                        <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="student avatar" />
                        <AvatarFallback>SW</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-semibold">Check your condition</h3>
                        <p className="text-sm text-muted-foreground">Check your every situation and your activities</p>
                    </div>
                </div>
                <Button className="w-full">Check It Now</Button>
            </CardContent>
        </Card>
    )
}

    
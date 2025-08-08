
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const moods = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😌", label: "Calm" },
    { emoji: "😟", label: "Anxious" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😠", label: "Angry" },
];

export function CheckInCard() {
    const [selectedMood, setSelectedMood] = useState<string | null>(null);
    const { toast } = useToast();

    const handleSubmit = () => {
        if (!selectedMood) {
            toast({
                title: "No Mood Selected",
                description: "Please select a mood before submitting.",
                variant: "destructive",
            });
            return;
        }
        console.log("Mood submitted:", selectedMood);
        toast({
            title: "Mood Submitted!",
            description: `You've checked in as feeling ${selectedMood}. Thank you!`,
        });
        // Here you would typically save the mood to the database
        setSelectedMood(null); // Reset after submission
    };

    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Daily Mood Check-in</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">How are you feeling today?</p>
                <div className="flex justify-center gap-4 mb-6">
                    {moods.map((mood) => (
                        <motion.button
                            key={mood.label}
                            onClick={() => setSelectedMood(mood.label)}
                            className={cn(
                                "text-4xl p-2 rounded-full transition-all duration-200",
                                selectedMood === mood.label ? "bg-primary/30 scale-125" : "hover:bg-primary/10"
                            )}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title={mood.label}
                        >
                            {mood.emoji}
                        </motion.button>
                    ))}
                </div>
                <Button onClick={handleSubmit} className="w-full">
                    Submit Mood
                </Button>
            </CardContent>
        </Card>
    );
}

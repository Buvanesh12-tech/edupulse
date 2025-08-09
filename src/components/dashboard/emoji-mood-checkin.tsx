
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LoaderCircle } from "lucide-react";

const emotions = [
    { name: 'Happy', emoji: '😊', color: 'bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30' },
    { name: 'Calm', emoji: '😌', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30 hover:bg-blue-500/30' },
    { name: 'Anxious', emoji: '😟', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30' },
    { name: 'Stressed', emoji: '😫', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30 hover:bg-orange-500/30' },
    { name: 'Sad', emoji: '😢', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30 hover:bg-purple-500/30' },
    { name: 'Angry', emoji: '😡', color: 'bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30' },
];

export default function EmojiMoodCheckin() {
    const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();
    const { user, userData } = useAuth();
    
    const handleSelect = async (emotionName: string) => {
        if (!user) {
             toast({ title: "Not Logged In", description: "You must be logged in to save your mood.", variant: "destructive" });
             return;
        }
        setIsSubmitting(true);
        setSelectedEmotion(emotionName);

        try {
            const studentRef = doc(db, "students", user.uid);
            await updateDoc(studentRef, {
                emotion: emotionName,
            });
            toast({
                title: "Mood Saved!",
                description: `Your mood has been logged as ${emotionName}.`,
            });
        } catch (error) {
            console.error("Failed to save emotion:", error);
            toast({ title: "Save Failed", description: "Could not save your mood. Please try again.", variant: "destructive" });
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Quick Mood Check-In</CardTitle>
                <CardDescription>How are you feeling right now? Select an emoji to log your current mood.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-4">
                {emotions.map((emotion) => (
                    <motion.button
                        key={emotion.name}
                        onClick={() => handleSelect(emotion.name)}
                        disabled={isSubmitting}
                        className={cn(
                            "flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-200 w-24 h-24",
                            emotion.color,
                            (selectedEmotion === emotion.name || userData?.emotion === emotion.name) && "ring-2 ring-primary scale-105",
                            isSubmitting && "cursor-not-allowed opacity-70"
                        )}
                        whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                    >
                        <span className="text-4xl">
                           {(isSubmitting && selectedEmotion === emotion.name) ? <LoaderCircle className="animate-spin" /> : emotion.emoji}
                        </span>
                        <span className="text-xs font-medium mt-2">{emotion.name}</span>
                    </motion.button>
                ))}
            </CardContent>
        </Card>
    )
}

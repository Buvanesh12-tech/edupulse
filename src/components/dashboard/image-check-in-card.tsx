
"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Smile, Meh, Frown, Angry, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertTitle, AlertDescription } from "../ui/alert";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

const emotions = [
    { name: 'Happy', icon: Smile, color: 'text-green-400', bgColor: 'hover:bg-green-500/10' },
    { name: 'Neutral', icon: Meh, color: 'text-yellow-400', bgColor: 'hover:bg-yellow-500/10' },
    { name: 'Sad', icon: Frown, color: 'text-blue-400', bgColor: 'hover:bg-blue-500/10' },
    { name: 'Angry', icon: Angry, color: 'text-red-400', bgColor: 'hover:bg-red-500/10' },
];

export default function ImageCheckInCard() {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();
    const { user } = useAuth();

    const getCameraPermission = useCallback(async () => {
        if (!navigator.mediaDevices?.getUserMedia) {
            console.error("Camera API not supported in this browser.");
            setHasCameraPermission(false);
            return;
        }
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            setHasCameraPermission(true);
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (error) {
            console.error('Error accessing camera:', error);
            setHasCameraPermission(false);
        }
    }, []);

    useEffect(() => {
        getCameraPermission();
    }, [getCameraPermission]);

    const handleEmotionSelect = async (emotion: string) => {
        setSelectedEmotion(emotion);
        if (!user) {
            toast({ title: "Not Logged In", description: "You must be logged in to save your emotion.", variant: "destructive" });
            return;
        }
        setIsSaving(true);
        try {
            const studentRef = doc(db, "students", user.uid);
            await updateDoc(studentRef, {
                emotion: emotion,
            });
            toast({
                title: "Emotion Saved!",
                description: `Your mood has been logged as ${emotion}.`,
            });
        } catch (error) {
            console.error("Failed to save emotion:", error);
            toast({ title: "Save Failed", description: "Could not save your emotion. Please try again.", variant: "destructive" });
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Video className="w-5 h-5 text-primary" />
                    Visual Check-In
                </CardTitle>
                <CardDescription>Select an emotion below to log how you're feeling.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="w-full aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center relative">
                    <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
                     {hasCameraPermission === false && (
                         <Alert variant="destructive" className="w-auto m-4">
                            <AlertTitle>Camera Access Denied</AlertTitle>
                            <AlertDescription>
                                Please enable camera permissions to use this feature.
                            </AlertDescription>
                        </Alert>
                    )}
                </div>

                <div className="w-full pt-4 border-t border-border/20">
                     <p className="text-center text-sm font-medium mb-4">How are you feeling right now?</p>
                     <div className="grid grid-cols-4 gap-2">
                        {emotions.map((emotion) => (
                             <Button
                                key={emotion.name}
                                variant="outline"
                                className={cn(
                                    "flex flex-col h-20 gap-2 items-center justify-center transition-all",
                                    emotion.bgColor,
                                    selectedEmotion === emotion.name && "ring-2 ring-primary"
                                )}
                                onClick={() => handleEmotionSelect(emotion.name)}
                                disabled={isSaving}
                            >
                                <emotion.icon className={cn("w-8 h-8", emotion.color)} />
                                <span className="text-xs">{emotion.name}</span>
                            </Button>
                        ))}
                     </div>
                </div>

            </CardContent>
        </Card>
    );
}


"use client";

import React, { useRef, useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, LoaderCircle, AlertTriangle, Camera, Smile, Meh, Frown, Angry, Annoyed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

const emotions = [
    { name: "Happy", icon: Smile, color: "text-green-400" },
    { name: "Neutral", icon: Meh, color: "text-yellow-400" },
    { name: "Sad", icon: Frown, color: "text-blue-400" },
    { name: "Angry", icon: Angry, color: "text-red-400" },
    { name: "Stressed", icon: Annoyed, color: "text-purple-400" },
]

export default function ImageCheckInCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const { toast } = useToast();

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
    } catch (err) {
      console.error("Camera access denied", err);
      toast({
        title: "Camera Access Denied",
        description: "Please enable camera permissions in your browser settings.",
        variant: "destructive"
      });
    }
  };

  const stopCamera = () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        setCameraActive(false);
        setSelectedEmotion(null);
      }
  }

  const handleEmotionSelect = (emotion: string) => {
    setSelectedEmotion(emotion);
    toast({
        title: "Check-in Complete!",
        description: `You've logged your mood as: ${emotion}`
    })
  }

  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="w-5 h-5 text-primary" />
          Camera Check-In
        </CardTitle>
        <CardDescription>Select an emotion to log your current mood.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4">
        <div className="w-full aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center relative">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover ${!cameraActive ? 'hidden' : ''}`}
            />
            {!cameraActive && <Camera className="w-12 h-12 text-muted-foreground/50"/>}
        </div>
        
        <Button onClick={cameraActive ? stopCamera : startCamera} variant="outline" className="w-full">
            {cameraActive ? "Stop Camera" : "Start Camera"}
        </Button>
       
        <div className="w-full pt-4 border-t border-border/20">
            <p className="text-sm font-medium text-center mb-4 text-muted-foreground">How are you feeling?</p>
            <div className="flex justify-around items-center">
                {emotions.map(({ name, icon: Icon, color }) => (
                     <Button 
                        key={name}
                        variant="ghost" 
                        size="icon" 
                        className={cn("h-14 w-14 rounded-full flex-col gap-1 transition-all", selectedEmotion === name && 'bg-primary/20 scale-110')}
                        onClick={() => handleEmotionSelect(name)}
                        disabled={!cameraActive}
                    >
                        <Icon className={cn("w-6 h-6", color)} />
                        <span className="text-xs">{name}</span>
                    </Button>
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

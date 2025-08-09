"use client";

import React, { useRef, useState, useEffect } from "react";
import * as faceapi from "face-api.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video, Smile, LoaderCircle, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ImageCheckInCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Load face-api.js models from /public/models
  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
          faceapi.nets.faceExpressionNet.loadFromUri("/models")
        ]);
        setIsModelLoaded(true);
      } catch (err) {
        console.error("Error loading models", err);
        toast({
            variant: "destructive",
            title: "Model Load Error",
            description: "Could not load facial recognition models. Please refresh.",
        });
      }
    };
    loadModels();
  }, [toast]);

  // Start camera
  const startCamera = async () => {
    if (!videoRef.current) return;
    setIsLoading(true);
    setDetectedEmotion(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
          videoRef.current.srcObject = stream;
      }
      setIsCameraActive(true);
      setHasCameraPermission(true);
    } catch (err) {
      console.error("Camera access denied", err);
      setHasCameraPermission(false);
       toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
    } finally {
        setIsLoading(false);
    }
  };

  // Analyze emotions
  const analyzeEmotion = async () => {
    if (!videoRef.current || !isCameraActive) return;
    setIsLoading(true);
    try {
        const detection = await faceapi
          .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
          .withFaceExpressions();

        if (detection && detection.expressions) {
          const sorted = Object.entries(detection.expressions).sort((a, b) => b[1] - a[1]);
          const emotion = sorted[0][0];
          setDetectedEmotion(emotion.charAt(0).toUpperCase() + emotion.slice(1));
        } else {
          setDetectedEmotion("No face detected");
        }
    } catch(error) {
        console.error("Error analyzing emotion:", error);
        setDetectedEmotion("Analysis failed");
    } finally {
        setIsLoading(false);
    }
  };

  const handleSave = () => {
    if(!detectedEmotion || detectedEmotion === "No face detected" || detectedEmotion === "Analysis failed") {
        toast({ variant: "destructive", title: "Cannot Save", description: "No valid emotion detected to save." });
        return;
    }
    // In a real app, you would call a Firebase function here, e.g.:
    // await saveEmotion({ studentId: 'current-user-id', emotion: detectedEmotion, timestamp: new Date() });
    toast({
        title: "Result Saved!",
        description: `Your emotion "${detectedEmotion}" has been logged.`
    });
  }

  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="w-5 h-5 text-primary" />
          Mood Check-In
        </CardTitle>
        <CardDescription>Analyze your facial expression to log your mood.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4">
        <div className="w-full aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover ${!isCameraActive ? 'hidden' : ''}`}
            />
            {!isCameraActive && <Video className="w-12 h-12 text-muted-foreground" />}
        </div>
        
        { hasCameraPermission === false && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Camera Access Denied</AlertTitle>
                <AlertDescription>Please enable camera permissions to continue.</AlertDescription>
            </Alert>
        )}

        <div className="w-full grid grid-cols-2 gap-2">
            {!isCameraActive ? (
                <Button onClick={startCamera} disabled={!isModelLoaded || isLoading} className="w-full col-span-2">
                    {isLoading ? <LoaderCircle className="animate-spin" /> : "Start Camera"}
                </Button>
            ) : (
                <>
                    <Button onClick={analyzeEmotion} disabled={isLoading}>
                         {isLoading ? <LoaderCircle className="animate-spin" /> : "Analyze Emotion"}
                    </Button>
                    <Button onClick={handleSave} disabled={isLoading || !detectedEmotion}>
                         Save Result
                    </Button>
                </>
            )}
        </div>

        {detectedEmotion && (
          <div className="flex items-center gap-2 mt-2 text-lg font-semibold text-primary">
            <Smile className="w-5 h-5" />
            <span>{detectedEmotion}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


"use client";

import React, { useRef, useState, useEffect } from "react";
import * as faceapi from 'face-api.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, LoaderCircle, AlertTriangle, Camera, Smile, Meh, Frown, Angry } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const MODEL_URL = '/models';

export default function ImageCheckInCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);
        setModelsLoaded(true);
      } catch (error) {
        console.error("Model loading failed:", error);
        toast({
            title: "Model Loading Failed",
            description: "The AI models for facial analysis could not be loaded. Please refresh the page.",
            variant: "destructive"
        });
        setModelsLoaded(false);
      }
    };
    loadModels();
  }, [toast]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
      setDetectedEmotion(null);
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
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
    setDetectedEmotion(null);
  }

  const handleAnalyzeEmotion = async () => {
    if (!videoRef.current || !modelsLoaded) return;
    
    setIsLoading(true);
    setDetectedEmotion(null);

    const detections = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
    
    if (detections) {
      const expressions = detections.expressions;
      const primaryEmotion = Object.keys(expressions).reduce((a, b) => expressions[a as keyof typeof expressions] > expressions[b as keyof typeof expressions] ? a : b);
      setDetectedEmotion(primaryEmotion);
    } else {
      setDetectedEmotion("No face detected");
    }
    
    setIsLoading(false);
  };

  const EmotionIcon = () => {
    if (!detectedEmotion) return null;
    switch(detectedEmotion) {
        case 'happy': return <Smile className="w-6 h-6 text-green-400" />;
        case 'neutral': return <Meh className="w-6 h-6 text-yellow-400" />;
        case 'sad': return <Frown className="w-6 h-6 text-blue-400" />;
        case 'angry': return <Angry className="w-6 h-6 text-red-400" />;
        default: return <p className="text-sm text-muted-foreground">{detectedEmotion}</p>;
    }
  };

  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="w-5 h-5 text-primary" />
          Camera Check-In
        </CardTitle>
        <CardDescription>Use your camera for a quick emotion check-in.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4">
        {!modelsLoaded && !toast && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Model Loading Failed</AlertTitle>
                <AlertDescription>The AI models for facial analysis could not be loaded. Please refresh the page.</AlertDescription>
            </Alert>
        )}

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
        
        <div className="w-full grid grid-cols-2 gap-4">
             <Button onClick={cameraActive ? stopCamera : startCamera} variant="outline" disabled={!modelsLoaded}>
                {cameraActive ? "Stop Camera" : "Start Camera"}
             </Button>
             <Button onClick={handleAnalyzeEmotion} disabled={!cameraActive || isLoading || !modelsLoaded}>
                {isLoading ? <LoaderCircle className="animate-spin" /> : "Analyze Emotion"}
            </Button>
        </div>
       
        {detectedEmotion && (
            <div className="w-full pt-4 border-t border-border/20 flex items-center justify-center gap-2">
                <EmotionIcon />
                <p className="font-semibold capitalize">{detectedEmotion}</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}

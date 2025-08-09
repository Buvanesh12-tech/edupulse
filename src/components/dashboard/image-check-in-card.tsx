
"use client";

import React, { useRef, useState, useEffect } from "react";
import * as faceapi from "face-api.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Smile, LoaderCircle, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ImageCheckInCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
            faceapi.nets.faceExpressionNet.loadFromUri("/models"),
        ]);
        setIsModelLoaded(true);
      } catch (err) {
        console.error("Error loading models", err);
        toast({
            title: "Model Loading Failed",
            description: "Could not load the AI models for face analysis. Please refresh the page.",
            variant: "destructive"
        })
      }
    };
    loadModels();
  }, [toast]);
  
  useEffect(() => {
    const enableCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasCameraPermission(true);
      } catch (err) {
        console.error("Camera access denied", err);
        setHasCameraPermission(false);
      }
    };

    enableCamera();
    
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, []);

  const analyzeEmotion = async () => {
    if (!videoRef.current || !isModelLoaded || !videoRef.current.srcObject) return;
    setIsAnalyzing(true);
    
    try {
        const detection = await faceapi
          .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
          .withFaceExpressions();

        if (detection && detection.expressions) {
          const sorted = Object.entries(detection.expressions).sort((a, b) => b[1] - a[1]);
          setDetectedEmotion(sorted[0][0]);
        } else {
          setDetectedEmotion("No face detected");
        }
    } catch(err) {
        console.error("Error during analysis", err);
        toast({
            title: "Analysis Failed",
            description: "An error occurred during facial analysis.",
            variant: "destructive"
        });
    }
    setIsAnalyzing(false);
  };
  
  useEffect(() => {
    if (isModelLoaded && hasCameraPermission) {
        intervalRef.current = setInterval(analyzeEmotion, 3000); // Analyze every 3 seconds
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isModelLoaded, hasCameraPermission]);

  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="w-5 h-5 text-primary" />
          Live Check-In
        </CardTitle>
        <CardDescription>The camera is analyzing your expression in real-time.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4">
        <div className="w-full aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover ${hasCameraPermission === null ? 'hidden' : ''}`}
            />
            {hasCameraPermission === null && <LoaderCircle className="w-8 h-8 animate-spin" />}
        </div>
        
        { hasCameraPermission === false && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Camera Access Denied</AlertTitle>
                <AlertDescription>Please enable camera permissions to continue.</AlertDescription>
            </Alert>
        )}

        <div className="flex items-center gap-2 mt-2 text-lg font-semibold capitalize h-8">
            {isAnalyzing && !detectedEmotion ? (
                <LoaderCircle className="w-6 h-6 animate-spin text-muted-foreground" />
            ) : detectedEmotion ? (
                <>
                    <Smile className="w-6 h-6 text-yellow-400" />
                    {detectedEmotion}
                </>
            ) : (
                <span className="text-sm text-muted-foreground">
                    {!isModelLoaded ? "Loading models..." : "Waiting for analysis..."}
                </span>
            )}
        </div>
      </CardContent>
    </Card>
  );
}

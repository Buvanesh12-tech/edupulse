
"use client";

import React, { useRef, useState, useEffect } from "react";
import * as faceapi from 'face-api.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, LoaderCircle, AlertTriangle, Camera, Smile, Meh, Frown, Angry } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const MODEL_URL = 'https://firebasestorage.googleapis.com/v0/b/firebase-studio-demos.appspot.com/o/models%2Fface-api-models%2F';

export default function ImageCheckInCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isLoadingModels, setIsLoadingModels] = useState(true);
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
      } finally {
        setIsLoadingModels(false);
      }
    };
    loadModels();
  }, [toast]);
  
  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({video: true});
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
      }
    };

    getCameraPermission();
    
    // Cleanup camera stream on unmount
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, []);

  const handleAnalyzeEmotion = async () => {
    if (!videoRef.current || !modelsLoaded || !hasCameraPermission) return;
    
    setIsAnalyzing(true);
    setDetectedEmotion(null);

    try {
        const detections = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
        
        if (detections) {
          const expressions = detections.expressions;
          const primaryEmotion = Object.keys(expressions).reduce((a, b) => expressions[a as keyof typeof expressions] > expressions[b as keyof typeof expressions] ? a : b);
          setDetectedEmotion(primaryEmotion);
          toast({
            title: "Analysis Complete",
            description: `Detected emotion: ${primaryEmotion}`
          });
        } else {
          setDetectedEmotion("No face detected");
        }
    } catch (error) {
        console.error("Emotion analysis failed:", error);
        toast({
            title: "Analysis Failed",
            description: "Could not analyze the emotion from the camera feed.",
            variant: "destructive"
        });
    } finally {
        setIsAnalyzing(false);
    }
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
        {isLoadingModels && (
            <div className="flex items-center text-sm text-muted-foreground">
                <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />
                Loading AI models...
            </div>
        )}

        {!isLoadingModels && !modelsLoaded && (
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
              className={`w-full h-full object-cover ${hasCameraPermission !== true ? 'hidden' : ''}`}
            />
            {hasCameraPermission !== true && (
                <div className="text-center text-muted-foreground p-4">
                    <Camera className="w-12 h-12 text-muted-foreground/50 mx-auto mb-2"/>
                    <p>Please grant camera access to continue.</p>
                </div>
            )}
        </div>
        
        <Button onClick={handleAnalyzeEmotion} disabled={isAnalyzing || !modelsLoaded || hasCameraPermission !== true} className="w-full">
            {isAnalyzing ? (
                <>
                    <LoaderCircle className="animate-spin mr-2" />
                    Analyzing...
                </>
            ) : "Analyze Emotion"}
        </Button>
       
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

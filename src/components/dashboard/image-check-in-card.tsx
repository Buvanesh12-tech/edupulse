
"use client";

import React, { useRef, useState, useEffect } from "react";
import * as faceapi from "face-api.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Smile, LoaderCircle, AlertTriangle, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const MODEL_URL = '/models';

export default function ImageCheckInCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [modelError, setModelError] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
        setModelsLoaded(true);
      } catch (err) {
        console.error("Error loading models", err);
        setModelError(true);
      }
    };
    loadModels();
  }, []);
  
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
        setDetectedEmotion(null);
      }
  }

  const handleAnalyzeEmotion = async () => {
    if (!videoRef.current || !modelsLoaded || !cameraActive || isAnalyzing) return;
    setIsAnalyzing(true);
    setDetectedEmotion(null);
    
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

  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="w-5 h-5 text-primary" />
          Live Check-In
        </CardTitle>
        <CardDescription>Use your camera to get an instant emotion reading.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4">
        {modelError ? (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Model Loading Failed</AlertTitle>
                <AlertDescription>The AI models for analysis could not be loaded. Please refresh.</AlertDescription>
            </Alert>
        ) : !modelsLoaded ? (
            <div className="flex items-center text-muted-foreground">
                <LoaderCircle className="w-5 h-5 animate-spin mr-2"/>
                Loading AI Models...
            </div>
        ) : (
            <>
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
                    <Button onClick={cameraActive ? stopCamera : startCamera} variant="outline">
                        {cameraActive ? "Stop Camera" : "Start Camera"}
                    </Button>
                    <Button onClick={handleAnalyzeEmotion} disabled={!cameraActive || isAnalyzing}>
                        {isAnalyzing ? <LoaderCircle className="animate-spin" /> : 'Analyze Emotion'}
                    </Button>
                </div>

                <div className="flex items-center gap-2 mt-2 text-lg font-semibold capitalize h-8">
                    {isAnalyzing ? (
                        <span className="text-sm text-muted-foreground">Analyzing...</span>
                    ) : detectedEmotion && (
                        <>
                            <Smile className="w-6 h-6 text-yellow-400" />
                            {detectedEmotion}
                        </>
                    )}
                </div>
            </>
        )}
      </CardContent>
    </Card>
  );
}

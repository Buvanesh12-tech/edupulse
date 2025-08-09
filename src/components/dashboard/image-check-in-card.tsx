
"use client";

import { useState, useRef, useEffect } from "react";
import * as faceapi from 'face-api.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle, Camera, LoaderCircle, Sparkles } from "lucide-react";

const MODEL_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights';

export function ImageCheckInCard() {
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
        setModelsLoaded(true);
      } catch (error) {
        console.error("Failed to load models", error);
        toast({
            title: "Model Loading Failed",
            description: "Could not load the face recognition models. Please refresh the page.",
            variant: "destructive"
        })
      }
    };
    loadModels();
  }, [toast]);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasCameraPermission(true);
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
      }
    };
    getCameraPermission();
  }, []);

  const handleAnalyze = async () => {
    if (!videoRef.current || !modelsLoaded) {
      toast({ title: "Error", description: "Camera or models not ready.", variant: "destructive" });
      return;
    }
    
    setIsAnalyzing(true);
    setDetectedEmotion(null);

    // It can take a moment for the analysis to complete.
    await new Promise(resolve => setTimeout(resolve, 500));


    const detections = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
    
    if (detections) {
      const expressions = detections.expressions;
      const dominantEmotion = Object.keys(expressions).reduce((a, b) => expressions[a] > expressions[b] ? a : b);
      setDetectedEmotion(dominantEmotion);
       toast({
          title: "Analysis Complete!",
          description: `We've detected you're feeling: ${dominantEmotion}`,
      });
    } else {
      toast({
          title: "No Face Detected",
          description: "We couldn't detect a face. Please make sure you are clearly visible in the frame.",
          variant: "destructive"
      });
    }

    setIsAnalyzing(false);
  };
  
  const getDisplayState = () => {
      if (!modelsLoaded) return { title: "Loading AI Models...", description: "Getting the magic ready. This might take a moment.", icon: <LoaderCircle className="w-8 h-8 animate-spin" /> };
      if (hasCameraPermission === null) return { title: "Requesting Camera...", description: "Please allow camera access to use this feature.", icon: <Camera className="w-8 h-8" /> };
      if (hasCameraPermission === false) return { title: "Camera Access Denied", description: "Enable camera permissions in your browser settings.", icon: <AlertTriangle className="w-8 h-8 text-destructive" /> };
      return null; // Ready state
  }
  
  const displayState = getDisplayState();

  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Camera Mood Check-in</CardTitle>
        <CardDescription>Analyze your facial expression to log your mood.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-video w-full bg-muted rounded-lg overflow-hidden border">
           <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            {displayState && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                     {displayState.icon}
                    <p className="font-semibold mt-2">{displayState.title}</p>
                    <p className="text-sm text-center">{displayState.description}</p>
                </div>
            )}
        </div>
        <canvas ref={canvasRef} className="hidden" />

        <div className="mt-4">
          <Button onClick={handleAnalyze} className="w-full" disabled={isAnalyzing || !!displayState}>
            {isAnalyzing ? (
              <><LoaderCircle className="animate-spin mr-2" /> Analyzing...</>
            ) : "Capture & Analyze"}
          </Button>
        </div>

         {detectedEmotion && (
            <Alert className="mt-4 bg-primary/10 border-primary/20">
                <Sparkles className="h-4 w-4 text-primary" />
                <AlertTitle>Emotion Detected!</AlertTitle>
                <AlertDescription className="capitalize">
                    You seem to be feeling: <strong>{detectedEmotion}</strong>
                </AlertDescription>
            </Alert>
        )}
      </CardContent>
    </Card>
  );
}

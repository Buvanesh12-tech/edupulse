
"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import * as faceapi from 'face-api.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, LoaderCircle, Camera, Smile, Meh, Frown, Angry, Mic, Square, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const MODEL_URL = '/models';

export default function ImageCheckInCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isLoadingModels, setIsLoadingModels] = useState(true);
  const [recordingStatus, setRecordingStatus] = useState<"inactive" | "recording" | "recorded">("inactive");
  const [recordedVideoUrl, setRecordedVideoUrl] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const loadModels = async () => {
      setIsLoadingModels(true);
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);
        setModelsLoaded(true);
      } catch (error) {
        console.error("Model loading failed:", error);
        toast({ title: "Error", description: "AI models failed to load.", variant: "destructive" });
        setModelsLoaded(false);
      } finally {
        setIsLoadingModels(false);
      }
    };
    loadModels();
  }, [toast]);
  
  const getCameraPermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({video: true});
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      return stream;
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
      return null;
    }
  }, []);

  useEffect(() => {
    getCameraPermission();
    
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
        mediaRecorderRef.current.stop();
      }
    }
  }, [getCameraPermission]);

  const startRecording = async () => {
    const stream = await getCameraPermission();
    if (!stream || !videoRef.current) return;
    
    // Ensure the video element is playing the live stream
    videoRef.current.srcObject = stream;
    videoRef.current.play();

    setRecordedVideoUrl(null);
    setDetectedEmotion(null);
    setRecordingStatus("recording");

    const recorder = new MediaRecorder(stream);
    mediaRecorderRef.current = recorder;
    const chunks: Blob[] = [];
    
    recorder.ondataavailable = (event) => {
      chunks.push(event.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      setRecordedVideoUrl(url);
      setRecordingStatus("recorded");
    };

    recorder.start();
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
    }
  };


  const handleAnalyzeEmotion = async () => {
    if (!videoRef.current || !modelsLoaded || recordingStatus !== 'recorded') return;
    
    setIsAnalyzing(true);
    setDetectedEmotion(null);

    // Ensure the recorded video is what's being analyzed
    if(recordedVideoUrl && videoRef.current.src !== recordedVideoUrl) {
        videoRef.current.src = recordedVideoUrl;
        await videoRef.current.play();
    }

    // Give it a moment to load and play
    await new Promise(res => setTimeout(res, 500));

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
            description: "Could not analyze the emotion from the video.",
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
          Video Check-In
        </CardTitle>
        <CardDescription>Record a short video and analyze your emotion.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4">
        {isLoadingModels && (
            <div className="flex items-center text-sm text-muted-foreground">
                <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />
                Loading AI models...
            </div>
        )}

        <div className="w-full aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center relative">
            <video
              ref={videoRef}
              autoPlay
              muted={recordingStatus !== 'recorded'}
              playsInline
              className={`w-full h-full object-cover`}
              src={recordedVideoUrl || undefined}
              loop={recordingStatus === 'recorded'}
            />
            {hasCameraPermission !== true && (
                <div className="text-center text-muted-foreground p-4">
                    <Camera className="w-12 h-12 text-muted-foreground/50 mx-auto mb-2"/>
                    <p>Please grant camera access to continue.</p>
                </div>
            )}
        </div>
        
        <div className="w-full grid grid-cols-2 gap-4">
            {recordingStatus !== 'recording' ? (
                <Button onClick={startRecording} disabled={isAnalyzing || !modelsLoaded || hasCameraPermission !== true}>
                    <Mic className="mr-2"/>
                    Start Recording
                </Button>
            ) : (
                <Button onClick={stopRecording} variant="destructive">
                    <Square className="mr-2"/>
                    Stop Recording
                </Button>
            )}

            <Button onClick={handleAnalyzeEmotion} disabled={isAnalyzing || recordingStatus !== 'recorded' || !modelsLoaded}>
                {isAnalyzing ? (
                    <LoaderCircle className="animate-spin mr-2" />
                ) : (
                    <Play className="mr-2"/>
                )}
                Analyze Emotion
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


"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import *veo from 'face-api.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, LoaderCircle, Camera, Smile, Meh, Frown, Angry } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertTitle, AlertDescription } from "../ui/alert";

const MODEL_URL = 'https://firebasestorage.googleapis.com/v0/b/genkit-1f63d.appspot.com/o/models%2F';

// A simplified client-side sentiment analysis
const getSentiment = (text: string): string => {
    const positiveWords = ['happy', 'good', 'great', 'awesome', 'wonderful', 'pleased'];
    const negativeWords = ['sad', 'bad', 'terrible', 'awful', 'angry'];
    const lowerText = text.toLowerCase();

    if (positiveWords.some(word => lowerText.includes(word))) return 'Happy';
    if (negativeWords.some(word => lowerText.includes(word))) return 'Sad';
    return 'Neutral';
};

export default function ImageCheckInCard() {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [modelsLoaded, setModelsLoaded] = useState(false);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isLoadingModels, setIsLoadingModels] = useState(true);
    const [transcript, setTranscript] = useState("");
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<any>(null);

    const { toast } = useToast();

    // --- Face API ---
    useEffect(() => {
        const loadModels = async () => {
            setIsLoadingModels(true);
            try {
                await Promise.all([
                    veo.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                    veo.nets.faceExpressionNet.loadFromUri(MODEL_URL)
                ]);
                setModelsLoaded(true);
            } catch (error) {
                console.error("Model loading failed:", error);
                setModelsLoaded(false);
            } finally {
                setIsLoadingModels(false);
            }
        };
        loadModels();
    }, []);

    const getCameraPermission = useCallback(async () => {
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

    const handleAnalyzeEmotion = async () => {
        if (!videoRef.current || !modelsLoaded) return;
        setIsAnalyzing(true);
        setDetectedEmotion(null);
        try {
            const detections = await veo.detectSingleFace(videoRef.current, new veo.TinyFaceDetectorOptions()).withFaceExpressions();
            if (detections) {
                const expressions = detections.expressions;
                const primaryEmotion = Object.keys(expressions).reduce((a, b) => expressions[a as keyof typeof expressions] > expressions[b as keyof typeof expressions] ? a : b);
                setDetectedEmotion(primaryEmotion);
                toast({ title: "Analysis Complete", description: `Detected emotion: ${primaryEmotion}` });
            } else {
                setDetectedEmotion("No face detected");
            }
        } catch (error) {
            console.error("Emotion analysis failed:", error);
            toast({ title: "Analysis Failed", description: "Could not analyze emotion.", variant: "destructive" });
        } finally {
            setIsAnalyzing(false);
        }
    };

    const EmotionIcon = () => {
        if (!detectedEmotion) return null;
        switch (detectedEmotion) {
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
                    Facial Emotion Check-In
                </CardTitle>
                <CardDescription>Analyze your emotion directly from your camera.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                {(isLoadingModels || hasCameraPermission === null) && (
                    <div className="flex items-center text-sm text-muted-foreground">
                        <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />
                        {isLoadingModels ? "Loading AI models..." : "Accessing camera..."}
                    </div>
                )}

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

                <Button onClick={handleAnalyzeEmotion} disabled={isAnalyzing || !modelsLoaded || !hasCameraPermission}>
                    {isAnalyzing ? <LoaderCircle className="animate-spin" /> : "Analyze Emotion"}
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

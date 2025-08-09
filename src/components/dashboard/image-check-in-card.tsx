
"use client";

import * as React from "react";
import * as faceapi from 'face-api.js';
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Video, Camera, Smile, LoaderCircle, AlertTriangle, Save } from "lucide-react";

// In a real app, you would get this from the authenticated user's session
const STUDENT_ID = "demo_student_123";

export default function ImageCheckInCard() {
    const videoRef = React.useRef<HTMLVideoElement>(null);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);

    const [hasCameraPermission, setHasCameraPermission] = React.useState<boolean | null>(null);
    const [isModelsLoaded, setIsModelsLoaded] = React.useState(false);
    const [isCapturing, setIsCapturing] = React.useState(false);
    const [isAnalyzing, setIsAnalyzing] = React.useState(false);
    const [detectedEmotion, setDetectedEmotion] = React.useState<string | null>(null);
    const [stream, setStream] = React.useState<MediaStream | null>(null);
    
    const { toast } = useToast();

    // Load face-api.js models
    React.useEffect(() => {
        const loadModels = async () => {
            const MODEL_URL = '/models';
            try {
                await Promise.all([
                    faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                    faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
                    faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
                    faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
                ]);
                setIsModelsLoaded(true);
            } catch (error) {
                 console.error("Failed to load models:", error);
                 toast({
                    variant: "destructive",
                    title: "Model Loading Failed",
                    description: "Could not load the AI models for face detection. Please refresh the page.",
                });
            }
        };
        loadModels();
    }, [toast]);

    const startWebcam = async () => {
        setIsCapturing(true);
        setDetectedEmotion(null);
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
            setStream(mediaStream);
            setHasCameraPermission(true);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (error) {
            console.error('Error accessing camera:', error);
            setHasCameraPermission(false);
            setIsCapturing(false);
            toast({
                variant: 'destructive',
                title: 'Camera Access Denied',
                description: 'Please enable camera permissions in your browser settings.',
            });
        }
    };
    
    const stopWebcam = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
         if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setIsCapturing(false);
    }

    const handleCapture = async () => {
        if (!videoRef.current) return;
        setIsAnalyzing(true);
        setDetectedEmotion(null);
        
        try {
            const detections = await faceapi.detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceExpressions();
            if (detections.length > 0) {
                const expressions = detections[0].expressions;
                const emotion = Object.keys(expressions).reduce((a, b) => expressions[a as keyof typeof expressions] > expressions[b as keyof typeof expressions] ? a : b);
                setDetectedEmotion(emotion);
            } else {
                 toast({
                    variant: "destructive",
                    title: "No Face Detected",
                    description: "Could not detect a face. Please make sure you are in a well-lit area and facing the camera.",
                });
            }
        } catch(error) {
            console.error("Analysis failed:", error);
            toast({
                variant: "destructive",
                title: "Analysis Failed",
                description: "An error occurred during emotion analysis.",
            });
        } finally {
            setIsAnalyzing(false);
            stopWebcam();
        }
    };
    
    const handleSaveResult = () => {
        if (!detectedEmotion) return;
        // This is where you would call a Firebase function
        // For now, we'll just log it to the console
        console.log({
            studentId: STUDENT_ID,
            detectedEmotion: detectedEmotion,
            timestamp: new Date().toISOString()
        });
        toast({
            title: "Result Saved!",
            description: `Your emotion (${detectedEmotion}) has been logged.`,
        });
        setDetectedEmotion(null);
    }

    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Video /> Image Check-in</CardTitle>
                <CardDescription>Use your camera to analyze and log your current mood.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                
                {hasCameraPermission === false && (
                    <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>Camera Access Required</AlertTitle>
                        <AlertDescription>Please allow camera access to use this feature.</AlertDescription>
                    </Alert>
                )}
                
                <div className="aspect-video bg-muted/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                   <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                   {!isCapturing && (
                        <div className="absolute flex flex-col items-center text-muted-foreground">
                            <Camera className="w-12 h-12 mb-2"/>
                            <p>Camera feed is off</p>
                        </div>
                   )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    {!isCapturing ? (
                        <Button className="w-full" onClick={startWebcam} disabled={!isModelsLoaded}>
                            {isModelsLoaded ? <Video className="mr-2"/> : <LoaderCircle className="mr-2 animate-spin"/>}
                            {isModelsLoaded ? "Start Check-In" : "Loading Models..."}
                        </Button>
                    ) : (
                        <Button className="w-full" onClick={handleCapture} disabled={isAnalyzing}>
                             {isAnalyzing ? <LoaderCircle className="mr-2 animate-spin"/> : <Camera className="mr-2"/>}
                             {isAnalyzing ? "Analyzing..." : "Capture"}
                        </Button>
                    )}
                </div>
                
                {detectedEmotion && (
                    <div className="p-4 bg-primary/10 rounded-lg text-center space-y-3">
                       <h3 className="text-lg font-semibold flex items-center justify-center gap-2"><Smile /> Emotion Detected: <span className="capitalize text-primary">{detectedEmotion}</span></h3>
                       <Button className="w-full" onClick={handleSaveResult}>
                            <Save className="mr-2"/>
                            Save Result
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

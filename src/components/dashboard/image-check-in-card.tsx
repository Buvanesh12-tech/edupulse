
"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Camera, LoaderCircle, SmilePlus } from "lucide-react";
import { analyzeEmotionFromImage } from "@/ai/flows/analyze-emotion-from-image";

export function ImageCheckInCard() {
    const { toast } = useToast();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);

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
            toast({
              variant: 'destructive',
              title: 'Camera Access Denied',
              description: 'Please enable camera permissions in your browser settings to use this feature.',
            });
          }
        };
    
        getCameraPermission();

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        }
      }, [toast]);

    const handleCapture = async () => {
        if (!videoRef.current) {
            toast({
                title: "Error",
                description: "Camera feed is not available.",
                variant: "destructive"
            });
            return;
        }

        setIsLoading(true);
        setDetectedEmotion(null);
        
        const canvas = document.createElement("canvas");
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const context = canvas.getContext("2d");
        if (context) {
            context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
            const dataUri = canvas.toDataURL("image/jpeg");

            try {
                const result = await analyzeEmotionFromImage({ photoDataUri: dataUri });
                setDetectedEmotion(result.emotion);
                toast({
                    title: "Emotion Detected!",
                    description: `The AI detected that you might be feeling: ${result.emotion}.`,
                });
                // Here you would typically save the emotion to the database
            } catch (error) {
                 console.error("Emotion analysis failed:", error);
                 toast({
                    title: "Analysis Failed",
                    description: "Could not analyze the image. Please try again.",
                    variant: "destructive",
                });
            }
        }
        setIsLoading(false);
    }

    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>AI Mood Check-in</CardTitle>
                <CardDescription>Use your camera for an instant mood analysis.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
                 <div className="relative mb-4 w-full aspect-video bg-muted rounded-lg overflow-hidden border">
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                    {hasCameraPermission === false && (
                         <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                            <p className="text-white">Camera access is required.</p>
                         </div>
                    )}
                 </div>

                {hasCameraPermission === false && (
                    <Alert variant="destructive">
                        <AlertTitle>Camera Access Required</AlertTitle>
                        <AlertDescription>
                            Please allow camera access to use this feature.
                        </AlertDescription>
                    </Alert>
                )}

                {detectedEmotion && (
                    <div className="mb-4 p-3 bg-primary/10 rounded-lg">
                        <p className="font-semibold text-primary">Detected Emotion: {detectedEmotion}</p>
                    </div>
                )}

                <Button onClick={handleCapture} className="w-full" disabled={isLoading || hasCameraPermission !== true}>
                    {isLoading ? <LoaderCircle className="animate-spin" /> : <Camera className="mr-2" />}
                    Capture & Analyze
                </Button>
            </CardContent>
        </Card>
    );
}

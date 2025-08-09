
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mic, Square, LoaderCircle, Send, AlertTriangle, Smile, Frown, Bot, Angry, Timer } from 'lucide-react';
import { analyzeVoiceNote } from '@/ai/flows/analyze-voice-note-flow';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from '../ui/progress';

type RecordingStatus = "inactive" | "recording" | "stopped";
type Sentiment = "Happy" | "Sad" | "Fear" | "Angry" | null;
const RECORDING_DURATION = 60000; // 60 seconds

export default function VoiceJournalCard() {
    const [recordingStatus, setRecordingStatus] = useState<RecordingStatus>("inactive");
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<{ transcript: string; sentiment: Sentiment } | null>(null);
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [timeLeft, setTimeLeft] = useState(RECORDING_DURATION / 1000);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        // Cleanup timer on unmount
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    const getMicrophonePermission = async () => {
        if ("MediaRecorder" in window) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                setHasPermission(true);
                return stream;
            } catch (err) {
                console.error("Microphone access denied:", err);
                setHasPermission(false);
                toast({
                    variant: "destructive",
                    title: "Microphone Access Denied",
                    description: "Please enable microphone permissions in your browser settings.",
                });
                return null;
            }
        } else {
            alert("The MediaRecorder API is not supported in your browser.");
            return null;
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
            mediaRecorderRef.current.stop();
            if (timerRef.current) clearInterval(timerRef.current);
            setRecordingStatus("stopped");
            setTimeLeft(RECORDING_DURATION / 1000);
        }
    };
    
    const startRecording = async () => {
        setAnalysisResult(null);
        setAudioBlob(null);
        const stream = await getMicrophonePermission();
        if (stream) {
            setRecordingStatus("recording");
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];
            
            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };
            
            mediaRecorder.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
                setAudioBlob(blob);
                stream.getTracks().forEach(track => track.stop()); // Stop mic access after recording
            };

            mediaRecorder.start();

            // Start countdown timer
            setTimeLeft(RECORDING_DURATION / 1000);
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);

            // Stop recording after 1 minute
            setTimeout(() => {
                stopRecording();
            }, RECORDING_DURATION);
        }
    };

    const blobToDataURL = (blob: Blob): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    };

    const handleAnalysis = async () => {
        if (!audioBlob) return;
        setIsLoading(true);
        setAnalysisResult(null);
        try {
            const audioDataUrl = await blobToDataURL(audioBlob);
            const result = await analyzeVoiceNote({ audioDataUri: audioDataUrl });
            setAnalysisResult(result);
            toast({
                title: "Analysis Complete",
                description: "Your voice note has been analyzed.",
            });
        } catch (error) {
            console.error("Analysis failed:", error);
            toast({
                title: "Analysis Failed",
                description: "Could not analyze the voice note. Please try again.",
                variant: "destructive",
            });
        }
        setIsLoading(false);
    };

    const sentimentIcons: Record<NonNullable<Sentiment>, React.ReactNode> = {
        Happy: <Smile className="w-5 h-5 text-green-500" />,
        Sad: <Frown className="w-5 h-5 text-blue-500" />,
        Fear: <Bot className="w-5 h-5 text-yellow-500" />,
        Angry: <Angry className="w-5 h-5 text-red-500" />,
    };

    const progressValue = ((RECORDING_DURATION / 1000 - timeLeft) / (RECORDING_DURATION / 1000)) * 100;

    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Mic className="w-5 h-5 text-primary" />
                    Voice Journal
                </CardTitle>
                <CardDescription>Record a 1-minute audio log and get instant feedback on your sentiment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {hasPermission === false && (
                    <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>Microphone Access Required</AlertTitle>
                        <AlertDescription>Please grant permission to use this feature.</AlertDescription>
                    </Alert>
                )}

                <div className="flex items-center justify-center gap-4 p-4 bg-muted/50 rounded-lg">
                    {recordingStatus !== "recording" ? (
                        <Button onClick={startRecording} size="icon" className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600">
                            <Mic className="w-8 h-8" />
                        </Button>
                    ) : (
                        <Button onClick={stopRecording} size="icon" className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 animate-pulse">
                            <Square className="w-8 h-8" />
                        </Button>
                    )}
                </div>

                {recordingStatus === "recording" && (
                    <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5"><Timer className="w-4 h-4" /> Recording...</span>
                            <span>{timeLeft > 0 ? `${timeLeft}s left` : "Stopping..."}</span>
                        </div>
                        <Progress value={progressValue} className="h-2" />
                    </div>
                )}

                {audioBlob && recordingStatus === 'stopped' && (
                    <div className='space-y-4'>
                        <audio src={URL.createObjectURL(audioBlob)} controls className="w-full" />
                        <Button onClick={handleAnalysis} disabled={isLoading} className="w-full">
                            {isLoading ? <LoaderCircle className="animate-spin" /> : <><Send className="mr-2" /> Analyze Note</>}
                        </Button>
                    </div>
                )}
                
                {analysisResult && (
                    <div className="space-y-3 pt-4 border-t border-border/20">
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold">Analysis Result</h4>
                            <div className="flex items-center gap-2 text-sm font-medium">
                                {sentimentIcons[analysisResult.sentiment!]}
                                <span>{analysisResult.sentiment}</span>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground p-3 bg-muted/30 rounded-lg italic">
                           "{analysisResult.transcript}"
                        </p>
                    </div>
                )}

            </CardContent>
        </Card>
    );
}

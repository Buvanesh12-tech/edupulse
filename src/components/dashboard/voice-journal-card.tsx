
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mic, Square, LoaderCircle, Send, AlertTriangle, Smile, Meh, Frown } from 'lucide-react';
import { analyzeVoiceNote } from '@/ai/flows/analyze-voice-note-flow';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type RecordingStatus = "inactive" | "recording" | "stopped";
type Sentiment = "Positive" | "Negative" | "Neutral" | null;

export default function VoiceJournalCard() {
    const [recordingStatus, setRecordingStatus] = useState<RecordingStatus>("inactive");
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<{ transcript: string; sentiment: Sentiment } | null>(null);
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const { toast } = useToast();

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
            };
            mediaRecorder.start();
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            setRecordingStatus("stopped");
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
        Positive: <Smile className="w-5 h-5 text-green-500" />,
        Neutral: <Meh className="w-5 h-5 text-yellow-500" />,
        Negative: <Frown className="w-5 h-5 text-red-500" />,
    };

    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Mic className="w-5 h-5 text-primary" />
                    Voice Journal
                </CardTitle>
                <CardDescription>Record your thoughts and get instant feedback on your sentiment.</CardDescription>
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

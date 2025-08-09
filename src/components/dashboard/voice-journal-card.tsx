
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mic, Square, LoaderCircle, Send, AlertTriangle, Smile, Frown, Bot, Angry, BrainCircuit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from '../ui/textarea';

type RecordingStatus = "inactive" | "recording" | "stopped";
type Sentiment = "Happy" | "Sad" | "Fear" | "Angry" | "Neutral" | null;

const emotionMap: { [key: string]: { emoji: React.ReactNode, text: string } } = {
  Happy: { emoji: <Smile className="w-5 h-5 text-green-500" />, text: 'Happy' },
  Sad: { emoji: <Frown className="w-5 h-5 text-blue-500" />, text: 'Sad' },
  Fear: { emoji: <Bot className="w-5 h-5 text-yellow-500" />, text: 'Fear' },
  Angry: { emoji: <Angry className="w-5 h-5 text-red-500" />, text: 'Angry' },
  Neutral: { emoji: <Smile className="w-5 h-5 text-gray-500" />, text: 'Neutral' },
};


export default function VoiceJournalCard() {
    const [recordingStatus, setRecordingStatus] = useState<RecordingStatus>("inactive");
    const [transcript, setTranscript] = useState<string>("");
    const [isLoading, setIsLoading] = useState(false);
    const [sentiment, setSentiment] = useState<Sentiment>(null);
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const recognitionRef = useRef<SpeechRecognition | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            const recognition = recognitionRef.current;
            recognition.continuous = true;
            recognition.interimResults = true;

            recognition.onresult = (event) => {
                let interimTranscript = "";
                let finalTranscript = "";
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }
                 setTranscript(finalTranscript + interimTranscript);
            };

            recognition.onend = () => {
                setRecordingStatus("stopped");
            };

             recognition.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                toast({
                    title: "Recognition Error",
                    description: `An error occurred during speech recognition: ${event.error}`,
                    variant: "destructive"
                });
                setRecordingStatus("inactive");
            };
        }
        
        // Cleanup on unmount
        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };

    }, [toast]);
    
     const getMicrophonePermission = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            setHasPermission(true);
            // We don't need to hold on to the stream, just get permission.
            stream.getTracks().forEach(track => track.stop());
            return true;
        } catch (err) {
            console.error("Microphone access denied:", err);
            setHasPermission(false);
            toast({
                variant: "destructive",
                title: "Microphone Access Denied",
                description: "Please enable microphone permissions in your browser settings.",
            });
            return false;
        }
    };


    const startRecording = async () => {
        setTranscript("");
        setSentiment(null);

        const permissionGranted = await getMicrophonePermission();
        if (!permissionGranted) return;

        if (recognitionRef.current && recordingStatus === "inactive") {
            try {
                recognitionRef.current.start();
                setRecordingStatus("recording");
            } catch (e) {
                console.error("Could not start recognition service: ", e);
                 toast({
                    title: "Could not start recording",
                    description: "Please make sure your browser supports Speech Recognition.",
                    variant: "destructive"
                });
            }
        }
    };

    const stopRecording = () => {
        if (recognitionRef.current && recordingStatus === "recording") {
            recognitionRef.current.stop();
            setRecordingStatus("stopped");
        }
    };
    
    // Dummy sentiment analysis
    const handleAnalysis = () => {
        if (!transcript.trim()) return;
        setIsLoading(true);
        // This is a placeholder for a more complex client-side sentiment analysis
        setTimeout(() => {
            const words = transcript.toLowerCase().split(/\s+/);
            if (words.includes('happy') || words.includes('great')) setSentiment("Happy");
            else if (words.includes('sad') || words.includes('bad')) setSentiment("Sad");
            else if (words.includes('angry') || words.includes('frustrated')) setSentiment("Angry");
            else if (words.includes('scared') || words.includes('anxious')) setSentiment("Fear");
            else setSentiment("Neutral");
            setIsLoading(false);
            toast({
                title: "Analysis Complete",
                description: "Sentiment has been analyzed from your transcript."
            })
        }, 1000);
    }


    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Mic className="w-5 h-5 text-primary" />
                    Voice Journal
                </CardTitle>
                <CardDescription>Record your thoughts using your voice and get instant feedback.</CardDescription>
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

                {(transcript || recordingStatus === 'recording') && (
                    <div className="space-y-4">
                        <Textarea 
                            placeholder={recordingStatus === 'recording' ? "Listening..." : "Your transcribed text..."}
                            value={transcript}
                            onChange={(e) => setTranscript(e.target.value)}
                            rows={4}
                            className="bg-background/70"
                        />
                        <Button onClick={handleAnalysis} disabled={isLoading || !transcript.trim()} className="w-full">
                            {isLoading ? <LoaderCircle className="animate-spin" /> : <><BrainCircuit className="mr-2" /> Analyze Sentiment</>}
                        </Button>
                    </div>
                )}
                
                {sentiment && (
                    <div className="space-y-3 pt-4 border-t border-border/20">
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold">Analysis Result</h4>
                            <div className="flex items-center gap-2 text-sm font-medium">
                                {emotionMap[sentiment]?.emoji}
                                <span>{emotionMap[sentiment]?.text}</span>
                            </div>
                        </div>
                    </div>
                )}

            </CardContent>
        </Card>
    );
}

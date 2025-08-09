
"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mic, Square, LoaderCircle, BrainCircuit, AlertTriangle, Smile, Frown, Bot, Angry } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from '../ui/textarea';
import { useAuth } from '@/hooks/use-auth';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { analyzeVoiceNote } from '@/ai/flows/analyze-voice-note-flow';
import type { AnalyzeVoiceNoteOutput } from '@/ai/flows/types';


type RecordingStatus = "inactive" | "recording" | "stopped";
type Sentiment = AnalyzeVoiceNoteOutput['sentiment'] | null;


const emotionMap: { [key in NonNullable<Sentiment>]: { emoji: React.ReactNode, text: string } } = {
  Happy: { emoji: <Smile className="w-5 h-5 text-green-500" />, text: 'Happy' },
  Sad: { emoji: <Frown className="w-5 h-5 text-blue-500" />, text: 'Sad' },
  Fear: { emoji: <Bot className="w-5 h-5 text-yellow-500" />, text: 'Fear' },
  Angry: { emoji: <Angry className="w-5 h-5 text-red-500" />, text: 'Angry' },
};


export default function VoiceJournalCard() {
    const [recordingStatus, setRecordingStatus] = useState<RecordingStatus>("inactive");
    const [transcript, setTranscript] = useState<string>("");
    const [isLoading, setIsLoading] = useState(false);
    const [sentiment, setSentiment] = useState<Sentiment>(null);
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [audioDataUri, setAudioDataUri] = useState<string | null>(null);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    
    const { toast } = useToast();
    const { user } = useAuth();
    
    const getMicrophonePermission = useCallback(async () => {
        try {
            await navigator.mediaDevices.getUserMedia({ audio: true });
            setHasPermission(true);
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
    }, [toast]);

    useEffect(() => {
        // Automatically request permission on component mount
        getMicrophonePermission();
    }, [getMicrophonePermission]);


    const startRecording = async () => {
        setTranscript("");
        setSentiment(null);
        setAudioDataUri(null);

        const permissionGranted = await getMicrophonePermission();
        if (!permissionGranted) return;

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            audioChunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };

            mediaRecorderRef.current.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                const reader = new FileReader();
                reader.readAsDataURL(audioBlob);
                reader.onloadend = () => {
                    const base64Audio = reader.result as string;
                    setAudioDataUri(base64Audio);
                    handleAnalysis(base64Audio); // Automatically analyze after stopping
                };
                 stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorderRef.current.start();
            setRecordingStatus("recording");
        } catch (error) {
             console.error("Could not start recording: ", error);
             toast({
                title: "Could not start recording",
                description: "There was an issue with your microphone.",
                variant: "destructive"
            });
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && recordingStatus === "recording") {
            mediaRecorderRef.current.stop();
            setRecordingStatus("stopped");
        }
    };
    
    const handleAnalysis = async (audioUri: string) => {
        if (!audioUri || !user) return;
        setIsLoading(true);
        
        try {
            const result = await analyzeVoiceNote({ audioDataUri: audioUri });
            setTranscript(result.transcript);
            setSentiment(result.sentiment);

            const studentRef = doc(db, "students", user.uid);
            await updateDoc(studentRef, {
                emotion: result.sentiment
            });
            
            toast({
                title: "Analysis Complete & Saved",
                description: `Your emotion (${result.sentiment}) has been saved to your profile.`
            })

        } catch (error) {
             console.error("Error during voice analysis:", error);
            toast({
                title: "Analysis Failed",
                description: "Could not analyze the audio. Please try again.",
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Mic className="w-5 h-5 text-primary" />
                    Voice Journal
                </CardTitle>
                <CardDescription>Record your thoughts, and the AI will analyze and save your mood.</CardDescription>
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
                        <Button onClick={startRecording} size="icon" className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600" disabled={hasPermission !== true || isLoading}>
                            <Mic className="w-8 h-8" />
                        </Button>
                    ) : (
                        <Button onClick={stopRecording} size="icon" className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 animate-pulse">
                            <Square className="w-8 h-8" />
                        </Button>
                    )}
                </div>

                {(isLoading || transcript) && (
                    <div className="space-y-4 pt-4 border-t border-border/20">
                         {isLoading && (
                            <div className="flex items-center justify-center text-muted-foreground">
                                <LoaderCircle className="w-5 h-5 animate-spin mr-3" />
                                <span>Analyzing your voice note...</span>
                            </div>
                        )}
                        {transcript && !isLoading && (
                            <div>
                                <h4 className="text-sm font-semibold mb-2">Your voice translated to text:</h4>
                                <Textarea 
                                    placeholder="Your transcribed text..."
                                    value={transcript}
                                    readOnly
                                    rows={4}
                                    className="bg-background/70"
                                />
                            </div>
                        )}
                    </div>
                )}
                
                {sentiment && !isLoading && (
                    <div className="space-y-3 pt-4 border-t border-border/20">
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold flex items-center gap-2"><BrainCircuit className="w-5 h-5" /> Analysis Result</h4>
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


"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Mic, MicOff, Play, Square, LoaderCircle, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export function VoiceJournalCard() {
  const [permission, setPermission] = useState<boolean | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  const visualizerRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>();
  const audioContext = useRef<AudioContext | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const source = useRef<MediaStreamAudioSourceNode | null>(null);

  const { toast } = useToast();

  const getMicrophonePermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setPermission(true);
      return stream;
    } catch (err) {
      console.error("Microphone permission denied", err);
      setPermission(false);
      return null;
    }
  }, []);

  useEffect(() => {
      getMicrophonePermission();
  }, [getMicrophonePermission])


  const visualize = (stream: MediaStream) => {
    if (!audioContext.current) audioContext.current = new AudioContext();
    if (!analyser.current) analyser.current = audioContext.current.createAnalyser();

    source.current = audioContext.current.createMediaStreamSource(stream);
    source.current.connect(analyser.current);
    
    analyser.current.fftSize = 256;
    const bufferLength = analyser.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    const canvas = visualizerRef.current;
    if (!canvas) return;
    const canvasCtx = canvas.getContext("2d");

    const draw = () => {
      animationFrameId.current = requestAnimationFrame(draw);
      analyser.current?.getByteFrequencyData(dataArray);

      if (canvasCtx && canvas) {
        canvasCtx.fillStyle = "hsl(var(--card))";
        canvasCtx.fillRect(0, 0, canvas.width, canvas.height);
        
        let barHeight;
        let x = 0;
        const barWidth = (canvas.width / bufferLength) * 1.5;

        for (let i = 0; i < bufferLength; i++) {
          barHeight = dataArray[i];
          canvasCtx.fillStyle = `hsl(${barHeight + 150}, 100%, 50%)`;
          canvasCtx.fillRect(x, canvas.height - barHeight / 2, barWidth, barHeight / 2);
          x += barWidth + 1;
        }
      }
    };
    draw();
  };

  const startRecording = async () => {
    let stream = await getMicrophonePermission();
    if (!stream) {
      toast({ title: "Microphone needed", description: "Please allow microphone access to record.", variant: "destructive" });
      return;
    }

    setAudioURL(null);
    audioChunks.current = [];
    const mimeType = 'audio/webm; codecs=opus';
    
    if (!MediaRecorder.isTypeSupported(mimeType)) {
        toast({ title: "Unsupported browser", description: "Your browser does not support the required audio recording format.", variant: "destructive" });
        return;
    }

    mediaRecorder.current = new MediaRecorder(stream, { mimeType });
    mediaRecorder.current.ondataavailable = event => {
      if (event.data.size > 0) {
        audioChunks.current.push(event.data);
      }
    };
    mediaRecorder.current.onstop = () => {
      const audioBlob = new Blob(audioChunks.current, { type: mimeType });
      const audioUrl = URL.createObjectURL(audioBlob);
      setAudioURL(audioUrl);
    };

    mediaRecorder.current.start();
    setIsRecording(true);
    visualize(stream);
  };

  const stopRecording = () => {
    if (mediaRecorder.current) {
      mediaRecorder.current.stop();
      setIsRecording(false);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
       if (source.current) {
        source.current.disconnect();
      }
    }
  };

  const handleSave = () => {
      if (!audioURL) {
          toast({ title: "No recording", description: "Record something before saving.", variant: "destructive"})
          return;
      }
      toast({ title: "Journal Saved!", description: "Your voice journal entry has been saved (demo)."});
  }
  
  const getDisplayState = () => {
      if (permission === null) return { icon: <LoaderCircle className="w-8 h-8 animate-spin" />, title: "Requesting Mic Access...", description: "Please allow microphone permissions to use this feature." };
      if (permission === false) return { icon: <AlertTriangle className="w-8 h-8 text-destructive" />, title: "Microphone Access Denied", description: "To record a journal, enable microphone permissions in your browser settings." };
      return null;
  }

  const displayState = getDisplayState();

  return (
    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Voice Journal</CardTitle>
        <CardDescription>Record a short audio clip about your day.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="w-full h-24 bg-muted rounded-lg border flex items-center justify-center">
            {displayState ? (
                <div className="text-center text-muted-foreground p-2">
                    {displayState.icon}
                    <p className="font-semibold text-sm mt-2">{displayState.title}</p>
                    <p className="text-xs">{displayState.description}</p>
                </div>
            ) : (
                <canvas ref={visualizerRef} className="w-full h-full" />
            )}
        </div>

        {audioURL && (
          <audio controls src={audioURL} className="w-full h-10" />
        )}
        
        <div className="grid grid-cols-2 gap-4">
          <Button onClick={isRecording ? stopRecording : startRecording} disabled={!permission}>
            {isRecording ? <><MicOff className="mr-2"/>Stop</> : <><Mic className="mr-2" />Record</>}
          </Button>
          <Button onClick={handleSave} variant="secondary" disabled={!audioURL}>Save Journal</Button>
        </div>
      </CardContent>
    </Card>
  );
}

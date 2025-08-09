"use client";

import React, { useRef, useState, useEffect } from "react";
import * as faceapi from "face-api.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video, Smile } from "lucide-react";

export default function ImageCheckInCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  // Load face-api.js models from /public/models
  useEffect(() => {
    const loadModels = async () => {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
        await faceapi.nets.faceExpressionNet.loadFromUri("/models");
        setIsModelLoaded(true);
      } catch (err) {
        console.error("Error loading models", err);
      }
    };
    loadModels();
  }, []);

  // Start camera
  const startCamera = async () => {
    if (!videoRef.current) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setIsCameraActive(true);
    } catch (err) {
      console.error("Camera access denied", err);
    }
  };

  // Analyze emotions
  const analyzeEmotion = async () => {
    if (!videoRef.current) return;
    const detection = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (detection && detection.expressions) {
      const sorted = Object.entries(detection.expressions).sort((a, b) => b[1] - a[1]);
      setDetectedEmotion(sorted[0][0]); // highest probability emotion
    } else {
      setDetectedEmotion("No face detected");
    }
  };

  return (
    <Card className="rounded-2xl shadow-lg border border-gray-200 bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="w-5 h-5 text-gray-700" />
          Mood Check-In
        </CardTitle>
        <CardDescription>Analyze your facial expression to log your mood.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4">
        {/* Video feed */}
        <video
          ref={videoRef}
          autoPlay
          muted
          className="rounded-lg border border-gray-300 w-full max-w-md"
        />

        {/* Buttons */}
        {!isCameraActive ? (
          <Button onClick={startCamera} disabled={!isModelLoaded}>
            Start Camera
          </Button>
        ) : (
          <Button onClick={analyzeEmotion}>Analyze Emotion</Button>
        )}

        {/* Result */}
        {detectedEmotion && (
          <div className="flex items-center gap-2 mt-2 text-lg font-semibold">
            <Smile className="w-5 h-5 text-yellow-500" />
            {detectedEmotion}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

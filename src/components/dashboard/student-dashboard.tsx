
"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeeklyTrendsChart } from "./weekly-trends-chart";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useAuth } from "@/hooks/use-auth";
import { Skeleton } from "../ui/skeleton";
import React, { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { BookOpen, UserCheck, BarChart3, CalendarClock, Wind, Calendar, Mic } from "lucide-react";
import { QuickStatCard } from "./quick-stat-card";
import { EmotionStatusCard } from "./emotion-status-card";
import { AcademicPerformanceChart } from "./academic-performance-chart";
import { Chatbot } from "../chatbot";
import Link from "next/link";
import { MentorChat } from "./mentor-chat";
import { ImageCheckInCard } from "./image-check-in-card";
import { VoiceJournalCard } from "./voice-journal-card";

export function StudentDashboard() {
  const { user, userData, loading } = useAuth();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { toast } = useToast();
    
  const displayName = userData?.firstName ? `${userData.firstName}` : 'Student';
  const displayInitials = userData?.firstName ? userData.firstName.charAt(0) : 'S';

  const handleBreathingExercise = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      toast({
        title: "Feature Not Supported",
        description: "Your browser does not support the Web Speech API.",
        variant: "destructive",
      });
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    
    const textToRead = `
      Let's begin. Find a comfortable position.
      Breathe in deeply through your nose for four counts. One, two, three, four.
      Hold your breath for seven counts. One, two, three, four, five, six, seven.
      Exhale slowly through your mouth for eight counts. One, two, three, four, five, six, seven, eight.
      Repeat this cycle four times. You are doing great.
    `;
    
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
        setIsSpeaking(false);
        toast({
            title: "Speech Error",
            description: "Could not play the guided exercise.",
            variant: "destructive"
        })
    };

    window.speechSynthesis.speak(utterance);
  };


  return (
    <>
    <div className="container mx-auto py-10 px-4 md:px-6">
       <header className="mb-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
            <Avatar className="w-12 h-12">
                <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="student portrait" />
                <AvatarFallback>{loading ? <Skeleton className="h-12 w-12 rounded-full" /> : displayInitials}</AvatarFallback>
            </Avatar>
            <div>
                <h1 className="text-2xl md:text-3xl font-bold">
                {loading ? <Skeleton className="h-8 w-48" /> : `Good Morning, ${displayName}!`}
                </h1>
                <p className="text-muted-foreground mt-1">Here's your summary for today.</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            {/* Placeholder for notification bell */}
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <QuickStatCard title="Attendance" value="95%" icon={UserCheck} />
        <QuickStatCard title="Average Grade" value="B+" icon={BookOpen} />
        <QuickStatCard title="Upcoming" value="Math Exam" icon={CalendarClock} />
        <QuickStatCard title="Wellbeing" value="Calm" icon={BarChart3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-8">
            <ImageCheckInCard />
            <EmotionStatusCard />
            <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Wellness Activities</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                            <Wind className="w-6 h-6 text-blue-400" />
                            <div>
                                <p className="font-semibold">Breathing Exercise</p>
                                <p className="text-sm text-muted-foreground">Audio Guide</p>
                            </div>
                        </div>
                        <Button size="sm" onClick={handleBreathingExercise}>
                           {isSpeaking ? 'Stop' : 'Start'}
                        </Button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                            <Calendar className="w-6 h-6 text-purple-400" />
                            <div>
                                <p className="font-semibold">Book Mentor Session</p>
                                <p className="text-sm text-muted-foreground">Connect with your mentor</p>
                            </div>
                        </div>
                        <Button asChild size="sm" variant="secondary"><Link href="/book-appointment">Book Now</Link></Button>
                    </div>
                     <div className="pt-4 text-center">
                        <p className="text-sm text-muted-foreground italic">"Believe you can and you're halfway there."</p>
                    </div>
                </CardContent>
            </Card>
        </div>

        {/* Middle Column */}
        <div className="lg:col-span-2 space-y-8">
            <VoiceJournalCard />
            <MentorChat studentData={userData} />
            <AcademicPerformanceChart />
            <WeeklyTrendsChart />
        </div>
      </div>
    </div>
    <Chatbot />
    </>
  )
}

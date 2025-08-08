
"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeeklyTrendsChart } from "./weekly-trends-chart";
import { CheckInCard } from "./check-in-card";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import Image from "next/image";
import { useAuth } from "@/hooks/use-auth";
import { Skeleton } from "../ui/skeleton";
import React, { useState } from "react";
import { textToSpeech } from "@/ai/flows/text-to-speech";
import { Volume2, BookOpen, UserCheck, BarChart3, CalendarClock } from "lucide-react";
import { QuickStatCard } from "./quick-stat-card";
import { EmotionStatusCard } from "./emotion-status-card";
import { AcademicPerformanceChart } from "./academic-performance-chart";
import { Chatbot } from "../chatbot";

export function StudentDashboard() {
  const { user, userData, loading } = useAuth();
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
    
  const displayName = userData?.firstName ? `${userData.firstName}` : 'Student';
  const displayInitials = userData?.firstName ? userData.firstName.charAt(0) : 'S';

  const handleReadAloud = async () => {
    const textToRead = `
      Your upcoming check-in is a virtual meeting with your mentor, Dr. Emilia Winson, at the EduPulse Mentorship Center. 
      The meeting is scheduled for March 14th, 2024, at 9:00 PM.
    `;
    setIsGenerating(true);
    setAudioSrc(null);
    try {
      const result = await textToSpeech(textToRead);
      setAudioSrc(result.media);
    } catch (error) {
      console.error("Failed to generate audio:", error);
      // You could show a toast notification here
    } finally {
      setIsGenerating(false);
    }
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
            <EmotionStatusCard />
            <CheckInCard />
             <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                    <Calendar />
                     <div className="space-y-4 mt-4">
                        <div className="flex items-start gap-4 p-3 bg-muted/50 rounded-lg">
                             <Avatar className="w-10 h-10 mt-1">
                                <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="stress management" />
                                <AvatarFallback>MS</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">Manage stress</p>
                                <p className="text-sm text-muted-foreground">10:00pm - 12:00pm</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-3 bg-muted/50 rounded-lg">
                           <Avatar className="w-10 h-10 mt-1">
                                <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="study session" />
                                <AvatarFallback>P</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">Study Session</p>
                                <p className="text-sm text-muted-foreground">09:00am - 10:00am</p>
                            </div>
                        </div>
                        <Button variant="link" className="w-full">See More Schedule &rarr;</Button>
                    </div>
                </CardContent>
            </Card>
        </div>

        {/* Middle Column */}
        <div className="lg:col-span-2 space-y-8">
            <AcademicPerformanceChart />
            <WeeklyTrendsChart />
        </div>
      </div>
    </div>
    <Chatbot />
    </>
  )
}

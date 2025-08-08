
"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeeklyTrendsChart } from "./weekly-trends-chart";
import { CheckInCard } from "./check-in-card";
import { WellbeingScore } from "./wellbeing-score";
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
        <QuickStatCard title="Emotional State" value="Calm" icon={BarChart3} />
        <QuickStatCard title="Attendance" value="95%" icon={UserCheck} />
        <QuickStatCard title="Average Grade" value="B+" icon={BookOpen} />
        <QuickStatCard title="Upcoming" value="Math Exam" icon={CalendarClock} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-8">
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
            <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Upcoming Check-in</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-4 mb-4">
                        <Image src="https://placehold.co/150x100.png" width={150} height={100} alt="Hospital" className="rounded-lg" data-ai-hint="school building" />
                        <div>
                            <h4 className="font-semibold">EduPulse Mentorship Center</h4>
                            <p className="text-sm text-muted-foreground">Virtual Meeting</p>
                        </div>
                    </div>
                     <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-3">
                           <Avatar className="w-10 h-10">
                                <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="mentor portrait" />
                                <AvatarFallback>EW</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">Dr. Emilia Winson</p>
                                <p className="text-sm text-muted-foreground">Mentor</p>
                            </div>
                        </div>
                        <Button variant="secondary">Video Call</Button>
                    </div>
                    <div className="flex justify-between text-sm mt-4">
                        <span>14 Mar 2024</span>
                        <span>09:00 pm</span>
                    </div>
                    <div className="mt-4 space-y-2">
                      <Button onClick={handleReadAloud} disabled={isGenerating} className="w-full">
                        <Volume2 className="mr-2 h-4 w-4" />
                        {isGenerating ? 'Generating...' : 'Read Aloud'}
                      </Button>
                      {audioSrc && (
                        <audio controls autoPlay className="w-full">
                          <source src={audioSrc} type="audio/wav" />
                          Your browser does not support the audio element.
                        </audio>
                      )}
                    </div>
                </CardContent>
            </Card>
            <WeeklyTrendsChart />
        </div>
      </div>
    </div>
  )
}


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

export function StudentDashboard() {
  const { user, userData, loading } = useAuth();
    
  const displayName = userData?.firstName ? `${userData.firstName} ${userData.lastName.charAt(0)}.` : 'Student';

  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
       <header className="mb-8 flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold">
              {loading ? <Skeleton className="h-8 w-64" /> : `Hi, ${displayName}`}
            </h1>
            <p className="text-muted-foreground mt-1">Let's track your health daily!</p>
        </div>
        <div className="flex items-center gap-4">
            {/* Placeholder for icons */}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-8">
            <CheckInCard />
            <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                    <Image src="https://placehold.co/400x300.png" width={400} height={300} alt="Doctor checking patient" className="rounded-lg" data-ai-hint="doctor patient illustration" />
                </CardContent>
            </Card>
        </div>

        {/* Middle Column */}
        <div className="lg:col-span-1 space-y-8">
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
                </CardContent>
            </Card>
            <WeeklyTrendsChart />
            <WellbeingScore />
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1 space-y-8">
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
                </d</CardContent>
            </Card>
        </div>

      </div>
    </div>
  )
}

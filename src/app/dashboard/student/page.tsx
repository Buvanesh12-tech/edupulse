"use client";

import { useAuth } from "@/hooks/use-auth";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, MessageSquare, Briefcase, ArrowRight } from "lucide-react";
import Link from 'next/link';
import { motion } from "framer-motion";
import { WellbeingScore } from "@/components/dashboard/wellbeing-score";
import { EmotionStatusCard } from "@/components/dashboard/emotion-status-card";
import { MentorChat } from "@/components/dashboard/mentor-chat";
import { WeeklyTrendsChart } from "@/components/dashboard/weekly-trends-chart";
import ImageCheckInCard from "@/components/dashboard/image-check-in-card";
import VoiceJournalCard from "@/components/dashboard/voice-journal-card";

const actionCards = [
    {
      title: "How are you feeling?",
      description: "Log your mood and thoughts in your private journal.",
      icon: BookOpen,
      href: "/student-hub",
      buttonText: "Reflect Now"
    },
    {
      title: "Need to talk?",
      description: "Send a message to your assigned mentor for guidance.",
      icon: MessageSquare,
      href: "#",
      buttonText: "Message Mentor"
    },
    {
      title: "Book a Session",
      description: "Schedule a one-on-one meeting with your mentor.",
      icon: Briefcase,
      href: "/book-appointment",
      buttonText: "Book Now"
    }
]

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
};

export default function StudentDashboardPage() {
    const { user, userData, loading } = useAuth();
    
    const displayName = userData?.firstName || 'Student';

    return (
        <div className="container mx-auto py-10 px-4 md:px-6">
            <header className="mb-8">
                 <h1 className="text-3xl font-bold">
                    {loading ? <Skeleton className="h-8 w-64" /> : `Welcome, ${displayName}! 👋`}
                </h1>
                <p className="text-muted-foreground mt-1">Here is your personal space to track your well-being and connect with support.</p>
            </header>

            <main className="grid gap-8 lg:grid-cols-3">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="grid md:grid-cols-3 gap-6">
                        {actionCards.map((card, i) => (
                             <motion.div key={card.title} custom={i} variants={cardVariants} initial="hidden" animate="visible">
                                <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm h-full flex flex-col">
                                    <CardHeader>
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-muted rounded-full">
                                                <card.icon className="w-6 h-6 text-primary"/>
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg">{card.title}</CardTitle>
                                                <CardDescription className="text-xs">{card.description}</CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="flex-grow flex items-end">
                                        <Button variant="outline" className="w-full" asChild>
                                            <Link href={card.href}>{card.buttonText} <ArrowRight className="ml-2 w-4 h-4"/></Link>
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div custom={1} variants={cardVariants} initial="hidden" animate="visible">
                       <MentorChat studentData={userData}/>
                    </motion.div>
                    
                     <motion.div custom={2} variants={cardVariants} initial="hidden" animate="visible">
                        <WeeklyTrendsChart />
                     </motion.div>

                </div>

                {/* Right Column */}
                <div className="lg:col-span-1 space-y-8">
                     <motion.div custom={3} variants={cardVariants} initial="hidden" animate="visible">
                        <EmotionStatusCard />
                    </motion.div>
                    <motion.div custom={4} variants={cardVariants} initial="hidden" animate="visible">
                        <VoiceJournalCard />
                    </motion.div>
                     <motion.div custom={5} variants={cardVariants} initial="hidden" animate="visible">
                        <ImageCheckInCard />
                    </motion.div>
                    <motion.div custom={6} variants={cardVariants} initial="hidden" animate="visible">
                        <WellbeingScore />
                    </motion.div>
                </div>

            </main>
        </div>
    );
}

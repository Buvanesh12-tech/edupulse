import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { WeeklyTrendsChart } from "@/components/dashboard/weekly-trends-chart";
import { ArrowRight, BookOpen, MessageSquareHeart, Smile, Users, Bell } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const statCards = [
    { title: "Today's Emotion Summary", value: "😊 Positive", icon: Smile, description: "Overall mood is positive." },
    { title: "Weekly Trends", value: "📈 Stable", icon: Bell, description: "Emotion levels are consistent." },
    { title: "Active Alerts", value: "3", icon: Bell, description: "Students needing attention." },
];

const actionCards = [
    { title: "Mood Check-In", description: "How are you feeling today?", icon: Smile, href: "#" },
    { title: "Academic Reflection", description: "Reflect on your recent performance.", icon: BookOpen, href: "#" },
    { title: "Anonymous Wall", description: "Share your thoughts anonymously.", icon: MessageSquareHeart, href: "#" },
    { title: "Connect with Mentor", description: "Schedule a session with your mentor.", icon: Users, href: "#" },
];

export default function DashboardPage() {
    return (
        <div className="container mx-auto py-10">
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
                {statCards.map((card, index) => (
                     <Card key={card.title} className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                            <card.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{card.value}</div>
                            <p className="text-xs text-muted-foreground">{card.description}</p>
                        </CardContent>
                    </Card>
                ))}
                 <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm flex flex-col justify-center">
                    <CardContent className="pt-6">
                        <Button className="w-full" asChild>
                            <Link href="/students">View Student List <ArrowRight className="ml-2 h-4 w-4"/></Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <WeeklyTrendsChart />
                </div>
                <div className="lg:col-span-4 space-y-6">
                    {actionCards.map((card) => (
                        <Card key={card.title} className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors">
                            <CardHeader className="flex flex-row items-center gap-4">
                                <div className="bg-primary/20 p-3 rounded-full">
                                    <card.icon className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">{card.title}</CardTitle>
                                    <CardDescription>{card.description}</CardDescription>
                                </div>
                            </CardHeader>
                            <CardFooter>
                                <Button variant="link" className="p-0 text-primary" asChild>
                                    <Link href={card.href}>Start Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}

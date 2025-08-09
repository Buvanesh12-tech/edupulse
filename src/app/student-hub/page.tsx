
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookLock, MessageSquareHeart, Building2, MessageCircle, Gamepad2, Heart, Send } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";

const activityCards = [
    {
        id: 'journal',
        title: "Reflect Privately (My Journal)",
        description: "Write a personal note — only you can see it. Track your thoughts over time.",
        icon: BookLock,
        buttonText: "Save Note",
        buttonClass: "bg-blue-600 hover:bg-blue-700 text-white",
        type: 'input'
    },
    {
        id: 'class',
        title: "Speak to Your Class (Anonymously)",
        description: "Feeling something academic or emotional that others might relate to? Share anonymously.",
        icon: MessageSquareHeart,
        buttonText: "Post to Class",
        buttonClass: "bg-green-600 hover:bg-green-700 text-white",
        type: 'input'
    },
    {
        id: 'department',
        title: "Share with Department (Anonymous Insight)",
        description: "Post something department-wide — a suggestion, experience, or concern.",
        icon: Building2,
        buttonText: "Post Insight",
        buttonClass: "bg-orange-500 hover:bg-orange-600 text-white",
        type: 'input'
    },
    {
        id: 'wall',
        title: "Explore the Wall (Anonymous Posts from Others)",
        description: "Read what others are feeling. React with empathy. You're not alone.",
        icon: MessageCircle,
        buttonText: "Explore Posts",
        buttonClass: "bg-purple-600 hover:bg-purple-700 text-white",
        href: "/the-wall",
        type: 'link'
    },
];

const gamifiedMoodCheckin = {
    title: "Mood Check-In (Gamified)",
    description: "Track your mood in a fun way! Choose emojis, take a quick quiz, or build your mood profile.",
    icon: Gamepad2,
    heartIcon: Heart,
    buttonText: "Check My Mood",
    buttonClass: "bg-pink-600 hover:bg-pink-700 text-white",
    href: "#"
};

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

export default function StudentHubPage() {
    return (
        <div className="container mx-auto py-12 px-4 md:px-6">
            <div className="text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">A private and judgment-free zone.</h1>
                <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">Choose how you'd like to reflect or express today. Your mental space matters, and your identity is safe.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {activityCards.map((card, index) => (
                    <motion.div key={card.title} custom={index} variants={cardVariants} initial="hidden" animate="visible">
                        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm h-full flex flex-col">
                            <CardContent className="p-8 flex-grow flex flex-col">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="p-3 bg-muted rounded-full">
                                        <card.icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-semibold mb-2">{card.title}</h2>
                                        <p className="text-muted-foreground">{card.description}</p>
                                    </div>
                                </div>
                                 {card.type === 'input' && (
                                    <div className="flex-grow flex flex-col space-y-4">
                                        <Textarea placeholder="What's on your mind?" className="flex-grow bg-background/70" rows={3}/>
                                        <Button className={`w-full ${card.buttonClass}`} size="lg">
                                            <Send className="mr-2 h-4 w-4"/>
                                            {card.buttonText}
                                        </Button>
                                    </div>
                                )}
                            </CardContent>
                            {card.type === 'link' && (
                                <div className="p-8 pt-0 mt-auto">
                                    <Button className={`w-full ${card.buttonClass}`} size="lg" asChild>
                                        <Link href={card.href!}>{card.buttonText}</Link>
                                    </Button>
                                </div>
                            )}
                        </Card>
                    </motion.div>
                ))}
            </div>

            <motion.div custom={4} variants={cardVariants} initial="hidden" animate="visible" className="mt-8">
                <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-8 flex flex-col md:flex-row items-center gap-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-muted rounded-full">
                                <gamifiedMoodCheckin.heartIcon className="w-8 h-8 text-pink-500" />
                            </div>
                            <div className="p-3 bg-muted rounded-full">
                                <gamifiedMoodCheckin.icon className="w-8 h-8 text-pink-500" />
                            </div>
                        </div>
                        <div className="flex-grow text-center md:text-left">
                            <h2 className="text-xl font-semibold">{gamifiedMoodCheckin.title}</h2>
                            <p className="text-muted-foreground">{gamifiedMoodCheckin.description}</p>
                        </div>
                        <Button className={`w-full md:w-auto ${gamifiedMoodCheckin.buttonClass}`} size="lg" asChild>
                            <Link href={gamifiedMoodCheckin.href}>{gamifiedMoodCheckin.buttonText}</Link>
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}

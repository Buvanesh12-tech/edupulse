
"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Send, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { doc, getDoc, DocumentData } from "firebase/firestore";
import { db } from "@/lib/firebase";

const placeholderMessages = [
    { role: 'mentor', content: "Hey! Just checking in. I saw your latest English score was fantastic. Great job!" },
    { role: 'user', content: "Thanks! I've been studying a lot more for that class." },
    { role: 'mentor', content: "It's definitely paying off. Remember to take breaks too. Let me know if you want to discuss any strategies for the upcoming history paper." },
];

interface MentorChatProps {
    studentData: DocumentData | null;
}

export function MentorChat({ studentData }: MentorChatProps) {
    const [mentor, setMentor] = useState<DocumentData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMentor = async () => {
            if (studentData?.mentorId) {
                setLoading(true);
                try {
                    const mentorRef = doc(db, "mentors", studentData.mentorId);
                    const mentorSnap = await getDoc(mentorRef);
                    if (mentorSnap.exists()) {
                        setMentor(mentorSnap.data());
                    } else {
                        console.log("No such mentor!");
                    }
                } catch (error) {
                    console.error("Error fetching mentor:", error);
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false);
            }
        };

        fetchMentor();
    }, [studentData]);

    const mentorName = mentor?.fullName || "Your Mentor";
    const mentorInitials = mentor?.fullName ? mentor.fullName.split(' ').map((n: string) => n[0]).join('') : 'M';


    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex-row items-center gap-4">
                <Avatar>
                    <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="mentor portrait"/>
                    <AvatarFallback>{loading ? <LoaderCircle className="animate-spin" /> : mentorInitials}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle>Conversation with your Mentor</CardTitle>
                    <CardDescription>{loading ? "Loading..." : mentorName}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="h-72 overflow-y-auto space-y-6 p-6">
                 {placeholderMessages.map((message, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
                    >
                         {message.role === 'mentor' && (
                            <Avatar className="w-8 h-8">
                                <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="mentor portrait" />
                                <AvatarFallback>{loading ? 'M' : mentorInitials}</AvatarFallback>
                            </Avatar>
                         )}
                         <div className={`rounded-2xl p-3 max-w-md text-sm ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                            <p>{message.content}</p>
                        </div>
                         {message.role === 'user' && (
                            <Avatar className="w-8 h-8">
                                <AvatarFallback>You</AvatarFallback>
                            </Avatar>
                         )}
                    </motion.div>
                ))}
            </CardContent>
            <CardFooter className="pt-6 border-t border-border/20">
                <div className="relative w-full">
                    <Textarea placeholder="Type your message to your mentor..." className="pr-16 bg-input/50"/>
                    <Button size="icon" className="absolute top-1/2 right-3 -translate-y-1/2">
                        <Send className="w-5 h-5"/>
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
}

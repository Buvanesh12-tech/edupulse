
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Send, MessageSquare, LoaderCircle } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { collection, getDocs, DocumentData } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { motion } from "framer-motion";

interface Student extends DocumentData {
  id: string;
  firstName: string;
  lastName: string;
}

const placeholderMessages = [
    { role: 'assistant', content: "Hey! Just checking in. How did the math test go?" },
    { role: 'user', content: "It was okay, a bit tough but I think I did alright. Thanks for asking!" },
    { role: 'assistant', content: "That's great to hear. Let me know if you want to go over any of the concepts before the final." },
];

export function CommunicationPanel() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

    useEffect(() => {
        const fetchStudents = async () => {
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, "students"));
                const studentsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                })) as Student[];
                setStudents(studentsData);
                if (studentsData.length > 0) {
                    setSelectedStudent(studentsData[0].id);
                }
            } catch (error) {
                console.error("Error fetching students:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStudents();
    }, []);

    return (
        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                    <MessageSquare className="w-6 h-6 text-primary" />
                    <CardTitle>Communication Panel</CardTitle>
                </div>
                {loading ? (
                    <LoaderCircle className="w-5 h-5 animate-spin" />
                ) : (
                    <Select value={selectedStudent ?? undefined} onValueChange={setSelectedStudent}>
                        <SelectTrigger className="w-[250px]">
                            <SelectValue placeholder="Select a student" />
                        </SelectTrigger>
                        <SelectContent>
                            {students.map(student => (
                                <SelectItem key={student.id} value={student.id}>
                                    {`${student.firstName} ${student.lastName}`}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}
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
                         {message.role === 'assistant' && (
                            <Avatar className="w-8 h-8">
                                <AvatarFallback>M</AvatarFallback>
                            </Avatar>
                         )}
                         <div className={`rounded-2xl p-3 max-w-md text-sm ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                            <p>{message.content}</p>
                        </div>
                         {message.role === 'user' && (
                            <Avatar className="w-8 h-8">
                                <AvatarFallback>{students.find(s => s.id === selectedStudent)?.firstName?.[0] || 'S'}</AvatarFallback>
                            </Avatar>
                         )}
                    </motion.div>
                ))}
            </CardContent>
            <CardFooter className="pt-6 border-t border-border/20">
                <div className="relative w-full">
                    <Textarea placeholder="Type your message..." className="pr-16 bg-input/50"/>
                    <Button size="icon" className="absolute top-1/2 right-3 -translate-y-1/2">
                        <Send className="w-5 h-5"/>
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
}

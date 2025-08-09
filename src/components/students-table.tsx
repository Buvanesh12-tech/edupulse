
"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { collection, getDocs, DocumentData } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface Student extends DocumentData {
  id: string;
  firstName: string;
  lastName: string;
  grade: string;
  email: string;
  emotion: string;
  risk: string;
  lastActivity: string;
}

const getRiskVariant = (risk: string) => {
    switch (risk.toLowerCase()) {
        case 'low': return 'secondary';
        case 'medium': return 'default';
        case 'high': return 'destructive';
        default: return 'outline';
    }
}

const emotionMap: { [key: string]: { emoji: string; text: string; color: string } } = {
    happy: { emoji: "😊", text: "Happy", color: "text-green-400" },
    calm: { emoji: "😌", text: "Calm", color: "text-blue-400" },
    anxious: { emoji: "😟", text: "Anxious", color: "text-yellow-400" },
    sad: { emoji: "😢", text: "Sad", color: "text-purple-400" },
    stressed: { emoji: "😫", text: "Stressed", color: "text-red-400" },
};


const emotions = Object.keys(emotionMap);
const risks = ["Low", "Medium", "High"];

export default function StudentsTable() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudents = async () => {
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, "students"));
                const studentsData = querySnapshot.docs.map(doc => {
                    const randomEmotionKey = emotions[Math.floor(Math.random() * emotions.length)];
                    const randomRisk = risks[Math.floor(Math.random() * risks.length)];
                    return {
                        id: doc.id,
                        ...doc.data(),
                        emotion: randomEmotionKey,
                        risk: randomRisk,
                        lastActivity: `${Math.floor(Math.random() * 24) + 1}h ago`,
                    } as Student;
                });
                setStudents(studentsData);
            } catch (error) {
                console.error("Error fetching students:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    if (loading) {
        return (
            <div className="rounded-2xl border border-border/20 bg-card/50 backdrop-blur-sm shadow-lg overflow-hidden p-4 space-y-2">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
            </div>
        )
    }

    return (
        <div className="rounded-2xl border border-border/20 bg-card/50 backdrop-blur-sm shadow-lg overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[300px]">Student</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Last Activity</TableHead>
                        <TableHead>Emotion Status</TableHead>
                        <TableHead>Risk Level</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {students.map((student, index) => {
                        const emotion = emotionMap[student.emotion];
                        return (
                        <motion.tr 
                            key={student.id} 
                            className="hover:bg-muted/50"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <TableCell className="font-medium">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="student portrait" />
                                        <AvatarFallback>{student.firstName?.[0]}{student.lastName?.[0]}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="font-semibold">{`${student.firstName} ${student.lastName}`}</div>
                                        <div className="text-xs text-muted-foreground">{student.email}</div>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>{student.grade}</TableCell>
                            <TableCell>{student.lastActivity}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                   <span className={`text-2xl ${emotion?.color}`}>{emotion?.emoji}</span>
                                   <span className="font-medium">{emotion?.text}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={getRiskVariant(student.risk)}>{student.risk}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button asChild variant="ghost" size="sm">
                                    <Link href={`/students/${student.id}`}>View Profile</Link>
                                </Button>
                            </TableCell>
                        </motion.tr>
                    )})}
                </TableBody>
            </Table>
        </div>
    )
}

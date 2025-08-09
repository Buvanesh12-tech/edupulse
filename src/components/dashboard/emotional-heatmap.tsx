
"use client";

import Link from "next/link";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { collection, getDocs, DocumentData } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "../ui/skeleton";

interface Student extends DocumentData {
  id: string;
  name: string;
  emotion: string;
}

const emotions = ["Calm", "Neutral", "Stressed", "Anxious"];

const getEmotionColor = (emotion: string) => {
    switch (emotion) {
        case "Calm": return "bg-green-500/80 hover:bg-green-500";
        case "Neutral": return "bg-yellow-500/80 hover:bg-yellow-500";
        case "Stressed": return "bg-red-500/80 hover:bg-red-500";
        case "Anxious": return "bg-blue-500/80 hover:bg-blue-500";
        default: return "bg-gray-500/80 hover:bg-gray-500";
    }
}

export function EmotionalHeatmap() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudents = async () => {
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, "students"));
                const studentsData = querySnapshot.docs.map(doc => {
                    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
                    const data = doc.data();
                    return {
                        id: doc.id,
                        name: `${data.firstName} ${data.lastName}`,
                        emotion: randomEmotion,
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
             <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2 md:gap-3">
                {Array.from({ length: 20 }).map((_, index) => (
                    <Skeleton key={index} className="aspect-square rounded-lg" />
                ))}
            </div>
        )
    }

    return (
        <TooltipProvider>
            <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2 md:gap-3">
                {students.map((student) => (
                    <Tooltip key={student.id} delayDuration={100}>
                        <TooltipTrigger asChild>
                            <Link href={`/students/${student.id}`}>
                                <div className={cn(
                                    "aspect-square rounded-lg transition-all duration-300",
                                    getEmotionColor(student.emotion),
                                    "hover:scale-110 hover:shadow-lg"
                                )}>
                                </div>
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{student.name} - {student.emotion}</p>
                        </TooltipContent>
                    </Tooltip>
                ))}
            </div>
        </TooltipProvider>
    )
}

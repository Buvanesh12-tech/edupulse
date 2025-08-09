
"use client";

import Link from "next/link";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { collection, onSnapshot, DocumentData, QuerySnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "../ui/skeleton";

interface Student extends DocumentData {
  id: string;
  name: string;
  emotion: string;
}

const getEmotionColor = (emotion: string) => {
    switch (emotion?.toLowerCase()) {
        case "calm": return "bg-green-500/80 hover:bg-green-500";
        case "happy": return "bg-green-500/80 hover:bg-green-500";
        case "neutral": return "bg-yellow-500/80 hover:bg-yellow-500";
        case "stressed": return "bg-orange-500/80 hover:bg-orange-500";
        case "anxious": return "bg-blue-500/80 hover:bg-blue-500";
        case "sad": return "bg-purple-500/80 hover:bg-purple-500";
        case "fear": return "bg-yellow-500/80 hover:bg-yellow-500";
        case "angry": return "bg-red-500/80 hover:bg-red-500";
        default: return "bg-gray-500/80 hover:bg-gray-500";
    }
}

export function EmotionalHeatmap() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        const unsubscribe = onSnapshot(collection(db, "students"), (querySnapshot: QuerySnapshot<DocumentData>) => {
            const studentsData = querySnapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    name: `${data.firstName} ${data.lastName}`,
                    emotion: data.emotion || "Neutral", // Default to Neutral if not set
                } as Student;
            });
            setStudents(studentsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching students with real-time updates:", error);
            setLoading(false);
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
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


"use client";

import Link from "next/link";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const students = [
  { id: "1", name: "Alice Johnson", emotion: "Calm" },
  { id: "2", name: "Bob Williams", emotion: "Stressed" },
  { id: "3", name: "Charlie Brown", emotion: "Neutral" },
  { id: "4", name: "Diana Prince", emotion: "Anxious" },
  { id: "5", name: "Ethan Hunt", emotion: "Calm" },
  { id: "6", name: "Fiona Glenanne", emotion: "Calm" },
  { id: "7", name: "George Costanza", emotion: "Stressed" },
  { id: "8", name: "Hannah Montana", emotion: "Neutral" },
  { id: "9", name: "Ian Malcolm", emotion: "Anxious" },
  { id: "10", name: "Jane Doe", emotion: "Calm" },
  { id: "11", name: "Kramer", emotion: "Neutral" },
  { id: "12", name: "Laura Palmer", emotion: "Stressed" },
  { id: "13", name: "Michael Scott", emotion: "Calm" },
  { id: "14", name: "Nancy Drew", emotion: "Anxious" },
  { id: "15", name: "Oscar Martinez", emotion: "Calm" },
  { id: "16", name: "Pam Beesly", emotion: "Neutral" },
  { id: "17", name: "Quentin Tarantino", emotion: "Anxious" },
  { id: "18", name: "Rachel Green", emotion: "Calm" },
  { id: "19", name: "Steve Rogers", emotion: "Stressed" },
  { id: "20", name: "Tony Stark", emotion: "Calm" },
];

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

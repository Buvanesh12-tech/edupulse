
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { motion } from "framer-motion";

const reports = [
    {
        title: "Weekly Wellbeing Summary",
        date: "October 23, 2023 - October 29, 2023",
        description: "A summary of your emotional check-ins, logged activities, and overall wellbeing score for the week."
    },
    {
        title: "Academic Progress Report - Q3",
        date: "September 1, 2023 - October 20, 2023",
        description: "An overview of your grades, assignment scores, and attendance for the third quarter."
    },
    {
        title: "Mentor Session Notes",
        date: "October 15, 2023",
        description: "A summary of your recent session with Dr. Emily Carter, including key discussion points and action items."
    },
     {
        title: "AI Analysis Report",
        date: "October 12, 2023",
        description: "An AI-generated analysis of your recent academic and emotional data, highlighting strengths and potential challenges."
    }
]

export default function MyReportsPage() {
    return (
        <div className="container mx-auto py-10 px-4 md:px-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">My Reports</h1>
                <p className="text-muted-foreground mt-1">Download and review your progress reports and summaries.</p>
            </header>

            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {reports.map((report, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm h-full flex flex-col">
                            <CardHeader className="flex flex-row items-start gap-4">
                                <div className="p-3 bg-muted rounded-full mt-1">
                                    <FileText className="w-6 h-6 text-primary"/>
                                </div>
                                <div>
                                    <CardTitle>{report.title}</CardTitle>
                                    <CardDescription>{report.date}</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-sm text-muted-foreground">{report.description}</p>
                            </CardContent>
                            <CardContent>
                                <Button className="w-full">
                                    <Download className="mr-2 h-4 w-4"/>
                                    Download PDF
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

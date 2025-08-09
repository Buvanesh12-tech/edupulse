
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AcademicPerformanceChart } from "@/components/dashboard/academic-performance-chart";
import { EmotionTrendChart } from "@/components/dashboard/emotion-trend-chart";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { analyzeStudentProgress } from "@/ai/flows/analyze-student-progress";
import { AnalysisReport } from "@/components/dashboard/analysis-report";
import { BrainCircuit, LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { AnalyzeStudentProgressOutput } from "@/ai/flows/types";

// Mock data for demonstration
const mockAcademicRecords = [
    { subject: "Math", score: 80, assessmentType: "Midterm Exam" },
    { subject: "Science", score: 90, assessmentType: "Final Project" },
    { subject: "History", score: 65, assessmentType: "Essay" },
    { subject: "English", score: 85, assessmentType: "Midterm Exam" },
];

const mockEmotionHistory = [
    { date: "2023-10-26", emotion: "Anxious", notes: "Stressed about the math test." },
    { date: "2023-10-24", emotion: "Happy", notes: "Did well on the English quiz." },
    { date: "2023-10-22", emotion: "Stressed", notes: "History essay is proving difficult." },
];

const mockTeacherNotes = [
    "Charlie has been distracted lately. Seems withdrawn.",
];


export default function StudentProfilePage({ params }: { params: { id: string } }) {
    // In a real app, you would fetch student data based on params.id
    const student = {
        id: params.id,
        name: "Charlie Brown",
        initials: "CB",
        grade: "9th Grade",
        email: "charlie.brown@example.com",
    };

    const [analysis, setAnalysis] = useState<AnalyzeStudentProgressOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleRunAnalysis = async () => {
        setLoading(true);
        setAnalysis(null);
        try {
            const result = await analyzeStudentProgress({
                studentName: student.name,
                academicRecords: mockAcademicRecords,
                emotionHistory: mockEmotionHistory,
                teacherNotes: mockTeacherNotes
            });
            setAnalysis(result);
        } catch (error) {
            console.error("Analysis failed:", error);
            toast({
                title: "Analysis Failed",
                description: "The AI analysis could not be completed. Please try again.",
                variant: "destructive",
            });
        }
        setLoading(false);
    }

    return (
        <div className="container mx-auto py-10">
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1 space-y-8">
                    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                        <CardHeader className="items-center text-center">
                            <Avatar className="w-24 h-24 mb-4">
                                <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="student portrait" />
                                <AvatarFallback>{student.initials}</AvatarFallback>
                            </Avatar>
                            <CardTitle className="text-2xl">{student.name}</CardTitle>
                            <CardDescription>{student.grade} | ID: {student.id}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm text-muted-foreground">
                                <p><strong>Email:</strong> {student.email}</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Teacher Notes</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div className="text-sm border-l-2 border-primary pl-4 py-2 bg-card/50 rounded-r-lg">
                                <p className="font-semibold">Ms. Davis - Math</p>
                                <p className="text-muted-foreground">Charlie has been distracted lately. Seems withdrawn.</p>
                           </div>
                           <Textarea placeholder="Add a new note..." className="bg-input/50"/>
                           <Button className="w-full">Save Note</Button>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2 space-y-8">
                    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                             <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <BrainCircuit className="w-6 h-6 text-primary" />
                                    <CardTitle>AI-Powered Analysis</CardTitle>
                                </div>
                                <Button onClick={handleRunAnalysis} disabled={loading}>
                                    {loading ? <LoaderCircle className="animate-spin" /> : "Run Analysis"}
                                </Button>
                            </div>
                            <CardDescription>Generate an AI report on the student's progress, strengths, and challenges.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <AnalysisReport analysis={analysis} loading={loading} />
                        </CardContent>
                    </Card>
                    <EmotionTrendChart />
                    <AcademicPerformanceChart />
                </div>
            </div>
        </div>
    );
}

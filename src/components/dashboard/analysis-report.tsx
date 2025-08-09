
"use client";

import { AnalyzeStudentProgressOutput } from "@/ai/flows/analyze-student-progress";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { BrainCircuit, LoaderCircle, Sparkles, Target, Lightbulb, TrendingUp, TrendingDown } from "lucide-react";

interface AnalysisReportProps {
    analysis: AnalyzeStudentProgressOutput | null;
    loading: boolean;
}

export function AnalysisReport({ analysis, loading }: AnalysisReportProps) {

    if (loading) {
        return (
            <div className="flex items-center justify-center h-48 text-muted-foreground">
                <LoaderCircle className="w-8 h-8 animate-spin mr-3" />
                <span>Generating AI Analysis...</span>
            </div>
        )
    }

    if (!analysis) {
        return (
             <div className="text-center text-muted-foreground h-48 flex flex-col items-center justify-center bg-muted/30 rounded-lg">
                <BrainCircuit className="w-10 h-10 mb-3" />
                <p className="font-semibold">Analysis Not Run</p>
                <p className="text-sm">Click "Run Analysis" to generate an AI-powered report.</p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div>
                <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    Overall Summary
                </h3>
                <p className="text-sm text-muted-foreground bg-muted/30 p-4 rounded-lg">{analysis.overallSummary}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
                 <div>
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-green-400" />
                        Identified Strengths
                    </h3>
                    <ul className="space-y-2 text-sm list-disc list-inside bg-muted/30 p-4 rounded-lg">
                        {analysis.identifiedStrengths.map((strength, index) => (
                            <li key={index}>{strength}</li>
                        ))}
                    </ul>
                </div>
                 <div>
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                        <TrendingDown className="w-5 h-5 text-red-400" />
                        Potential Challenges
                    </h3>
                    <ul className="space-y-2 text-sm list-disc list-inside bg-muted/30 p-4 rounded-lg">
                        {analysis.potentialChallenges.map((challenge, index) => (
                            <li key={index}>{challenge}</li>
                        ))}
                    </ul>
                </div>
            </div>

            <div>
                <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    Recommended Actions
                </h3>
                <ul className="space-y-2 text-sm list-disc list-inside bg-muted/30 p-4 rounded-lg">
                    {analysis.recommendedActions.map((action, index) => (
                        <li key={index}>{action}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

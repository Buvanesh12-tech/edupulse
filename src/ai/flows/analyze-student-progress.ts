
'use server';
/**
 * @fileOverview A flow for analyzing a student's progress based on academic and emotional data.
 *
 * - analyzeStudentProgress - A function that triggers the student analysis flow.
 * - AnalyzeStudentProgressInput - The input type for the analysis flow.
 * - AnalyzeStudentProgressOutput - The return type for the analysis flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

// Define the structure for individual academic records
const AcademicRecordSchema = z.object({
  subject: z.string().describe('The academic subject, e.g., "Math", "Science".'),
  score: z.number().describe('The numerical score or grade.'),
  assessmentType: z.string().describe('The type of assessment, e.g., "Midterm Exam", "Homework".'),
});

// Define the structure for individual emotion check-ins
const EmotionRecordSchema = z.object({
  date: z.string().describe('The date of the check-in.'),
  emotion: z.string().describe('The emotion reported by the student, e.g., "Happy", "Anxious", "Stressed".'),
  notes: z.string().optional().describe('Optional notes from the student for that check-in.'),
});

// Define the input schema for the analysis flow
export const AnalyzeStudentProgressInputSchema = z.object({
  studentName: z.string().describe("The student's full name."),
  academicRecords: z.array(AcademicRecordSchema).describe("An array of the student's academic records."),
  emotionHistory: z.array(EmotionRecordSchema).describe("An array of the student's recent emotion check-ins."),
  teacherNotes: z.array(z.string()).optional().describe("Optional notes from teachers or mentors."),
});
export type AnalyzeStudentProgressInput = z.infer<typeof AnalyzeStudentProgressInputSchema>;

// Define the output schema for the analysis flow
export const AnalyzeStudentProgressOutputSchema = z.object({
  overallSummary: z.string().describe("A brief, high-level summary of the student's current progress and wellbeing."),
  identifiedStrengths: z.array(z.string()).describe("A list of identified strengths in academics or personal growth."),
  potentialChallenges: z.array(z.string()).describe("A list of potential challenges or areas needing attention."),
  recommendedActions: z.array(z.string()).describe("A list of concrete, actionable steps the mentor can take to support the student."),
});
export type AnalyzeStudentProgressOutput = z.infer<typeof AnalyzeStudentProgressOutputSchema>;


/**
 * A prompt that instructs the AI to analyze student data and generate a progress report.
 */
const analyzeStudentPrompt = ai.definePrompt({
  name: 'analyzeStudentPrompt',
  input: { schema: AnalyzeStudentProgressInputSchema },
  output: { schema: AnalyzeStudentProgressOutputSchema },
  prompt: `You are an expert educational psychologist and student mentor analyzing a student's profile for a mentorship platform called EduPulse. Your task is to provide a clear, empathetic, and actionable progress report for the student's assigned mentor.

Analyze the following data for the student, {{studentName}}:

**Academic Performance:**
{{#each academicRecords}}
- Subject: {{subject}}, Score: {{score}} ({{assessmentType}})
{{/each}}

**Emotional History:**
{{#each emotionHistory}}
- Date: {{date}}, Emotion: {{emotion}}{{#if notes}}, Notes: "{{notes}}"{{/if}}
{{/each}}

{{#if teacherNotes}}
**Teacher/Mentor Notes:**
{{#each teacherNotes}}
- "{{this}}"
{{/each}}
{{/if}}

Based on this data, generate a report with the following sections:
1.  **Overall Summary:** A brief, high-level summary of the student's current situation.
2.  **Identified Strengths:** Highlight positive trends, academic achievements, or resilient behaviors.
3.  **Potential Challenges:** Identify any worrying patterns, such as a decline in scores, persistent negative emotions, or mismatches between academic performance and emotional state. Be specific. For example, "A dip in Math scores coincides with increased reports of anxiety."
4.  **Recommended Actions:** Suggest 2-3 concrete, actionable steps the mentor can take. These should be supportive and targeted. For example, "Discuss time management strategies for upcoming History assignments," or "Initiate a conversation about the student's feelings of stress before science exams."

Your tone should be professional, supportive, and insightful. The output must be in the specified JSON format.
`,
});


/**
 * Defines the flow for analyzing student progress.
 */
const analyzeStudentProgressFlow = ai.defineFlow(
  {
    name: 'analyzeStudentProgressFlow',
    inputSchema: AnalyzeStudentProgressInputSchema,
    outputSchema: AnalyzeStudentProgressOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeStudentPrompt(input);
    if (!output) {
      throw new Error('Failed to get a response from the AI model.');
    }
    return output;
  }
);


/**
 * Wraps the Genkit flow for external consumption.
 * @param input The student data to analyze.
 * @returns A promise that resolves to the structured analysis output.
 */
export async function analyzeStudentProgress(input: AnalyzeStudentProgressInput): Promise<AnalyzeStudentProgressOutput> {
  return await analyzeStudentProgressFlow(input);
}

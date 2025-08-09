
'use server';
/**
 * @fileOverview A flow for analyzing a student's progress based on academic and emotional data.
 *
 * - analyzeStudentProgress - A function that triggers the student analysis flow.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import { AnalyzeStudentProgressInputSchema, AnalyzeStudentProgressOutputSchema, AnalyzeStudentProgressInput, AnalyzeStudentProgressOutput } from './types';


/**
 * A prompt that instructs the AI to analyze student data and generate a progress report.
 */
const analyzeStudentPrompt = ai.definePrompt({
  name: 'analyzeStudentPrompt',
  input: { schema: AnalyzeStudentProgressInputSchema },
  output: { schema: AnalyzeStudentProgressOutputSchema },
  model: googleAI.model('gemini-1.5-flash-latest'),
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
4.  **Recommended Actions:** Suggest one concrete, actionable step the mentor can take. These should be supportive and targeted. For example, "Discuss time management strategies for upcoming History assignments," or "Initiate a conversation about the student's feelings of stress before science exams."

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

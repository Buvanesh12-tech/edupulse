/**
 * @fileOverview Shared types and schemas for AI flows.
 */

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
  recommendedActions: z.array(z.string()).describe("A concrete, actionable step the mentor can take to support the student."),
});
export type AnalyzeStudentProgressOutput = z.infer<typeof AnalyzeStudentProgressOutputSchema>;


// Define the input schema for the voice note analysis flow
export const AnalyzeVoiceNoteInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio recording, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeVoiceNoteInput = z.infer<typeof AnalyzeVoiceNoteInputSchema>;


// Define the output schema for the voice note analysis flow
export const AnalyzeVoiceNoteOutputSchema = z.object({
  transcript: z.string().describe('The transcribed text from the audio.'),
  sentiment: z.enum(['Positive', 'Negative', 'Neutral']).describe('The overall sentiment of the transcribed text.'),
});
export type AnalyzeVoiceNoteOutput = z.infer<typeof AnalyzeVoiceNoteOutputSchema>;

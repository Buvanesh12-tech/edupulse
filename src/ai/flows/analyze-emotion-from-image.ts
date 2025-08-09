
'use server';
/**
 * @fileOverview A flow for analyzing a user's emotion from a facial image.
 *
 * - analyzeEmotionFromImage - A function that triggers the emotion analysis flow.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

const EmotionAnalysisInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a person's face, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type EmotionAnalysisInput = z.infer<typeof EmotionAnalysisInputSchema>;

const EmotionAnalysisOutputSchema = z.object({
  emotion: z.string().describe('The dominant emotion detected in the user\'s face, such as "Happy", "Sad", "Neutral", "Surprised", "Anxious", or "Angry".'),
});
export type EmotionAnalysisOutput = z.infer<typeof EmotionAnalysisOutputSchema>;

const emotionPrompt = ai.definePrompt({
  name: 'emotionPrompt',
  input: { schema: EmotionAnalysisInputSchema },
  output: { schema: EmotionAnalysisOutputSchema },
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are an expert in analyzing human emotions from facial expressions. Analyze the user's face in the provided image and identify the primary emotion they are displaying.

  Your response should only be the detected emotion, like "Happy", "Sad", "Neutral", etc.
  
  Photo: {{media url=photoDataUri}}`,
});

const analyzeEmotionFlow = ai.defineFlow(
  {
    name: 'analyzeEmotionFlow',
    inputSchema: EmotionAnalysisInputSchema,
    outputSchema: EmotionAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await emotionPrompt(input);
     if (!output) {
      throw new Error('Failed to get a response from the AI model.');
    }
    return output;
  }
);

export async function analyzeEmotionFromImage(input: EmotionAnalysisInput): Promise<EmotionAnalysisOutput> {
  return await analyzeEmotionFlow(input);
}


'use server';
/**
 * @fileOverview A flow for transcribing audio and analyzing sentiment.
 *
 * - analyzeVoiceNote: Transcribes an audio file and determines the sentiment of the text.
 * - AnalyzeVoiceNoteInput: The input type for the flow.
 * - AnalyzeVoiceNoteOutput: The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/googleai';

export const AnalyzeVoiceNoteInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio recording, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeVoiceNoteInput = z.infer<typeof AnalyzeVoiceNoteInputSchema>;

export const AnalyzeVoiceNoteOutputSchema = z.object({
  transcript: z.string().describe('The transcribed text from the audio.'),
  sentiment: z.enum(['Positive', 'Negative', 'Neutral']).describe('The overall sentiment of the transcribed text.'),
});
export type AnalyzeVoiceNoteOutput = z.infer<typeof AnalyzeVoiceNoteOutputSchema>;

const analyzeVoiceNotePrompt = ai.definePrompt({
    name: 'analyzeVoiceNotePrompt',
    input: { schema: z.object({ transcript: z.string() }) },
    output: { schema: AnalyzeVoiceNoteOutputSchema.pick({ sentiment: true }) },
    model: googleAI.model('gemini-1.5-flash-latest'),
    prompt: `Analyze the sentiment of the following text and classify it as "Positive", "Negative", or "Neutral".
    
    Text: "{{transcript}}"
    
    Return only the sentiment classification.`,
});


export const analyzeVoiceNoteFlow = ai.defineFlow(
  {
    name: 'analyzeVoiceNoteFlow',
    inputSchema: AnalyzeVoiceNoteInputSchema,
    outputSchema: AnalyzeVoiceNoteOutputSchema,
  },
  async (input) => {
    // 1. Transcribe the audio
    const { text: transcript } = await ai.generate({
        model: googleAI.model('gemini-1.5-flash-latest'),
        prompt: [
            { text: 'Transcribe the following audio recording.' },
            { media: { url: input.audioDataUri } },
        ],
    });

    if (!transcript) {
        throw new Error('Transcription failed.');
    }
    
    // 2. Analyze the sentiment of the transcript
    const { output } = await analyzeVoiceNotePrompt({ transcript });

     if (!output) {
      throw new Error('Failed to get a sentiment from the AI model.');
    }

    return {
        transcript,
        sentiment: output.sentiment,
    };
  }
);


export async function analyzeVoiceNote(input: AnalyzeVoiceNoteInput): Promise<AnalyzeVoiceNoteOutput> {
  return analyzeVoiceNoteFlow(input);
}

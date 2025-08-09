
'use server';
/**
 * @fileOverview A flow for transcribing audio and analyzing sentiment.
 *
 * - analyzeVoiceNote: Transcribes an audio file and determines the sentiment of the text.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/googleai';
import { AnalyzeVoiceNoteInputSchema, AnalyzeVoiceNoteOutputSchema, AnalyzeVoiceNoteInput, AnalyzeVoiceNoteOutput } from './types';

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

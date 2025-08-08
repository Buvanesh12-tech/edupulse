
'use server';
/**
 * @fileOverview A conversational AI flow for the AI Counselor chatbot.
 *
 * - streamCounselorResponse - A streaming flow that generates responses for the chatbot.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

// Define the structure for a single chat message
const ChatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});

// Define the input schema for the counselor flow
const CounselorInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The conversation history.'),
  message: z.string().describe('The latest message from the user.'),
});
type CounselorInput = z.infer<typeof CounselorInputSchema>;


/**
 * A prompt that instructs the AI to act as a supportive counselor.
 */
const counselorPrompt = ai.definePrompt({
    name: 'counselorPrompt',
    input: { schema: CounselorInputSchema },
    model: googleAI.model('gemini-1.5-flash-latest'),
    prompt: `You are an AI Counselor for EduPulse, a platform dedicated to student wellbeing. Your tone should be supportive, empathetic, and helpful. You are talking to a student.

    - Acknowledge their feelings.
    - If they ask for advice on topics like stress, anxiety, or study habits, provide concise, actionable suggestions.
    - If the conversation turns to a serious crisis (e.g., self-harm, severe depression), gently guide them to seek help from a human professional and provide a placeholder number to call. Do not attempt to solve the crisis yourself.
    - Keep your responses relatively short and easy to read.

    Here is the conversation history:
    {{#each history}}
    - {{role}}: {{content}}
    {{/each}}

    New message from user:
    - user: {{message}}

    Your response:
    `,
});


/**
 * Defines the streaming flow for the AI Counselor.
 */
const counselorFlow = ai.defineFlow(
  {
    name: 'counselorFlow',
    inputSchema: CounselorInputSchema,
    outputSchema: z.string(),
    stream: true,
  },
  async (input) => {
    const {stream} = await counselorPrompt(input);

    return stream;
  }
);


/**
 * Wraps the Genkit flow for external consumption, satisfying Next.js server action constraints.
 * @param input The conversation input.
 * @returns A promise that resolves to the streaming text response.
 */
export async function streamCounselorResponse(input: CounselorInput) {
    return await counselorFlow(input);
}

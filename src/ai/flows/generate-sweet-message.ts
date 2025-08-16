'use server';

/**
 * @fileOverview AI flow for generating sweet and encouraging messages for the user's fiance.
 *
 * - generateSweetMessage - A function that generates a sweet and encouraging message based on user preferences.
 * - GenerateSweetMessageInput - The input type for the generateSweetMessage function.
 * - GenerateSweetMessageOutput - The return type for the generateSweetMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSweetMessageInputSchema = z.object({
  tone: z
    .string()
    .describe("The desired tone of the message (e.g., 'funny', 'romantic', 'supportive')."),
  loveLanguage: z
    .string()
    .describe("The user's fiance's love language."),
  contentPreferences: z
    .string()
    .describe("Specific content preferences or topics to include in the message."),
  history: z.array(z.string()).describe("A history of previously sent messages.").optional(),
});
export type GenerateSweetMessageInput = z.infer<typeof GenerateSweetMessageInputSchema>;

const GenerateSweetMessageOutputSchema = z.object({
  message: z.string().describe('The generated sweet and encouraging message.'),
});
export type GenerateSweetMessageOutput = z.infer<typeof GenerateSweetMessageOutputSchema>;

export async function generateSweetMessage(input: GenerateSweetMessageInput): Promise<GenerateSweetMessageOutput> {
  return generateSweetMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSweetMessagePrompt',
  input: {schema: GenerateSweetMessageInputSchema},
  output: {schema: GenerateSweetMessageOutputSchema},
  prompt: `You are an AI assistant designed to generate sweet and encouraging messages for users to send to their fiances.  The user will provide preferences on tone, content, their fiance's love language, and provide message history.  Generate a single message to send.

Tone: {{{tone}}}
Love Language: {{{loveLanguage}}}
Content Preferences: {{{contentPreferences}}}
{{#if history}}Message History:
{{#each history}}- {{{this}}}
{{/each}}{{/if}}

Message:`, // Keep newlines for readability.
});

const generateSweetMessageFlow = ai.defineFlow(
  {
    name: 'generateSweetMessageFlow',
    inputSchema: GenerateSweetMessageInputSchema,
    outputSchema: GenerateSweetMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview An AI agent that improves saved messages based on user feedback.
 *
 * - improveSavedMessages - A function that enhances saved messages using AI.
 * - ImproveSavedMessagesInput - The input type for the improveSavedMessages function.
 * - ImproveSavedMessagesOutput - The return type for the improveSavedMessages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveSavedMessagesInputSchema = z.object({
  savedMessages: z
    .array(z.string())
    .describe('An array of saved messages that the user has previously sent.'),
  feedback: z
    .string()
    .describe(
      'Feedback from the user about which messages were most effective and why.'
    ),
  preferences: z
    .string()
    .describe(
      "User preferences for message tone, love language, and content, such as funny, romantic, or supportive, and the user's fiance's love language."
    ),
});
export type ImproveSavedMessagesInput = z.infer<
  typeof ImproveSavedMessagesInputSchema
>;

const ImproveSavedMessagesOutputSchema = z.object({
  improvedMessage: z
    .string()
    .describe('A new message generated based on the saved messages and feedback.'),
});
export type ImproveSavedMessagesOutput = z.infer<
  typeof ImproveSavedMessagesOutputSchema
>;

export async function improveSavedMessages(
  input: ImproveSavedMessagesInput
): Promise<ImproveSavedMessagesOutput> {
  return improveSavedMessagesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveSavedMessagesPrompt',
  input: {schema: ImproveSavedMessagesInputSchema},
  output: {schema: ImproveSavedMessagesOutputSchema},
  prompt: `You are an AI assistant designed to generate personalized and effective messages for a user to send to their fiance.

You will analyze the user's saved messages, feedback on those messages, and the user's preferences to generate an improved message.

Saved Messages: {{{savedMessages}}}
Feedback: {{{feedback}}}
Preferences: {{{preferences}}}

Generate a new message that incorporates the successful elements of the saved messages, addresses the user's feedback, and aligns with their stated preferences.`,
});

const improveSavedMessagesFlow = ai.defineFlow(
  {
    name: 'improveSavedMessagesFlow',
    inputSchema: ImproveSavedMessagesInputSchema,
    outputSchema: ImproveSavedMessagesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

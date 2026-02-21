
'use server';
/**
 * @fileOverview This file implements a Genkit flow to generate a personalized celebration message
 * after a marriage proposal is accepted, creating a magical and unique experience.
 *
 * - generateCelebrationMessage - A function that triggers the message generation flow.
 * - GenerateCelebrationMessageInput - The input type for the message generation.
 * - GenerateCelebrationMessageOutput - The output type for the generated message.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCelebrationMessageInputSchema = z.object({
  proposerName: z.string().describe("The name of the person who proposed (e.g., 'نونو')."),
  proposeeName: z.string().describe("The name of the person who accepted the proposal (e.g., 'جمانة')."),
});
export type GenerateCelebrationMessageInput = z.infer<typeof GenerateCelebrationMessageInputSchema>;

const GenerateCelebrationMessageOutputSchema = z.object({
  message: z.string().describe('A personalized, heartfelt celebration message or a vision of the future.'),
});
export type GenerateCelebrationMessageOutput = z.infer<typeof GenerateCelebrationMessageOutputSchema>;

const prompt = ai.definePrompt({
  name: 'celebrationMessagePrompt',
  input: {schema: GenerateCelebrationMessageInputSchema},
  output: {schema: GenerateCelebrationMessageOutputSchema},
  prompt: `You are an AI assistant specialized in crafting beautiful and heartfelt romantic messages.

Your task is to generate a personalized celebration message or a short vision of the future for a newly engaged couple.

The proposer's name is '{{{proposerName}}}' and the proposee's name is '{{{proposeeName}}}'.

Make the message magical, unique, and deeply romantic, focusing on their shared future and love.

Example:
"My dearest جمانة, every moment with you is a dream come true. As we embark on this beautiful journey, I envision a lifetime of laughter, adventures, and endless love by your side. Forever yours, نونو."

Now, generate a message for {{{proposerName}}} and {{{proposeeName}}}:
`,
});

const generateCelebrationMessageFlow = ai.defineFlow(
  {
    name: 'generateCelebrationMessageFlow',
    inputSchema: GenerateCelebrationMessageInputSchema,
    outputSchema: GenerateCelebrationMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function generateCelebrationMessage(input: GenerateCelebrationMessageInput): Promise<GenerateCelebrationMessageOutput> {
  return generateCelebrationMessageFlow(input);
}

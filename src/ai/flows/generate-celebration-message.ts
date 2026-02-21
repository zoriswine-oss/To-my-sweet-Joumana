
'use server';
/**
 * @fileOverview This file implements a Genkit flow to generate a personalized celebration message
 * after a marriage proposal is accepted in Arabic.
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
  message: z.string().describe('A personalized, heartfelt celebration message in Arabic.'),
});
export type GenerateCelebrationMessageOutput = z.infer<typeof GenerateCelebrationMessageOutputSchema>;

const prompt = ai.definePrompt({
  name: 'celebrationMessagePrompt',
  input: {schema: GenerateCelebrationMessageInputSchema},
  output: {schema: GenerateCelebrationMessageOutputSchema},
  prompt: `أنت مساعد ذكاء اصطناعي متخصص في صياغة رسائل رومانسية جميلة وصادقة باللغة العربية.

مهمتك هي إنشاء رسالة احتفالية شخصية أو رؤية قصيرة للمستقبل لزوجين مخطوبين حديثاً.

اسم صاحب العرض هو '{{{proposerName}}}' واسم المخطوبة هي '{{{proposeeName}}}'.

اجعل الرسالة سحرية، فريدة، ورومانسية للغاية، مع التركيز على مستقبلهما المشترك وحبهما.

مثال:
"عزيزتي جمانة، كل لحظة معك هي حلم يتحقق. وبينما ننطلق في هذه الرحلة الجميلة، أتخيل حياة مليئة بالضحك والمغامرات والحب الذي لا ينتهي بجانبك. لك للأبد، نونو."

الآن، أنشئ رسالة لـ {{{proposerName}}} و {{{proposeeName}}}:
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

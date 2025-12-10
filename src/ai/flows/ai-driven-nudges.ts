'use server';

/**
 * @fileOverview AI-driven reminders for important family events, renewals, and health checkups.
 *
 * - aiNudges - A function that handles the generation of AI nudges.
 * - AiNudgesInput - The input type for the aiNudges function.
 * - AiNudgesOutput - The return type for the aiNudges function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiNudgesInputSchema = z.object({
  familyDetails: z.string().describe('A detailed description of the family members, including their names, ages, and important dates (birthdays, anniversaries).'),
  documentDetails: z.string().describe('Details of important family documents, including passport expiry dates, Aadhaar update deadlines, and insurance policy renewal dates.'),
  healthDetails: z.string().describe('Details of family health, including vaccination schedules, medicine follow-ups, and health checkup reminders.'),
});
export type AiNudgesInput = z.infer<typeof AiNudgesInputSchema>;

const AiNudgesOutputSchema = z.object({
  nudges: z.array(z.string()).describe('An array of AI-generated nudges for important family events, renewals, and health checkups.'),
});
export type AiNudgesOutput = z.infer<typeof AiNudgesOutputSchema>;

export async function aiNudges(input: AiNudgesInput): Promise<AiNudgesOutput> {
  return aiNudgesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiNudgesPrompt',
  input: {schema: AiNudgesInputSchema},
  output: {schema: AiNudgesOutputSchema},
  prompt: `You are a helpful assistant that generates gentle, AI-driven reminders for families.

  Based on the provided family details, document details, and health details, create a list of personalized nudges to help the family stay organized and proactive.

  Family Details: {{{familyDetails}}}
  Document Details: {{{documentDetails}}}
  Health Details: {{{healthDetails}}}

  Nudges should be clear, concise, and actionable.  Focus on important events, renewals, and health checkups.  Make the nudges gentle and caring.

  Return the nudges as a list of strings.
  `,
});

const aiNudgesFlow = ai.defineFlow(
  {
    name: 'aiNudgesFlow',
    inputSchema: AiNudgesInputSchema,
    outputSchema: AiNudgesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

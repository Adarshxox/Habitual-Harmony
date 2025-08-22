'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized habit tips based on user tracking history.
 *
 * - personalizedHabitTips - A function that triggers the personalized habit tips flow.
 * - PersonalizedHabitTipsInput - The input type for the personalizedHabitTips function.
 * - PersonalizedHabitTipsOutput - The return type for the personalizedHabitTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedHabitTipsInputSchema = z.object({
  habitName: z.string().describe('The name of the habit.'),
  trackingHistory: z
    .string()
    .describe(
      'A string summarizing the user history, including dates and completion status.'
    ),
});
export type PersonalizedHabitTipsInput = z.infer<
  typeof PersonalizedHabitTipsInputSchema
>;

const PersonalizedHabitTipsOutputSchema = z.object({
  tip: z.string().describe('A personalized tip based on tracking history.'),
});
export type PersonalizedHabitTipsOutput = z.infer<
  typeof PersonalizedHabitTipsOutputSchema
>;

export async function personalizedHabitTips(
  input: PersonalizedHabitTipsInput
): Promise<PersonalizedHabitTipsOutput> {
  return personalizedHabitTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedHabitTipsPrompt',
  input: {schema: PersonalizedHabitTipsInputSchema},
  output: {schema: PersonalizedHabitTipsOutputSchema},
  prompt: `You are a habit formation expert. Based on the user's habit tracking history, provide a personalized tip to help them stay motivated and improve consistency with habit building.

Habit name: {{habitName}}
Tracking history: {{trackingHistory}}

Personalized tip:`,
});

const personalizedHabitTipsFlow = ai.defineFlow(
  {
    name: 'personalizedHabitTipsFlow',
    inputSchema: PersonalizedHabitTipsInputSchema,
    outputSchema: PersonalizedHabitTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

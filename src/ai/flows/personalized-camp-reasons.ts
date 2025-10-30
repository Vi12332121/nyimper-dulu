'use server';

/**
 * @fileOverview A personalized camp reasons AI agent.
 *
 * - personalizedCampReasons - A function that handles the generation of personalized reasons for joining the camp.
 * - PersonalizedCampReasonsInput - The input type for the personalizedCampReasons function.
 * - PersonalizedCampReasonsOutput - The return type for the personalizedCampReasons function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCampReasonsInputSchema = z.object({
  age: z.number().describe('The age of the prospective student.'),
  currentSkills: z.string().describe('The current skills of the prospective student.'),
  experience: z.string().describe('The experience of the prospective student.'),
});
export type PersonalizedCampReasonsInput = z.infer<typeof PersonalizedCampReasonsInputSchema>;

const PersonalizedCampReasonsOutputSchema = z.object({
  reasons: z.string().describe('Personalized reasons why FutureSkills Camp is uniquely suited to the individual.'),
});
export type PersonalizedCampReasonsOutput = z.infer<typeof PersonalizedCampReasonsOutputSchema>;

export async function personalizedCampReasons(input: PersonalizedCampReasonsInput): Promise<PersonalizedCampReasonsOutput> {
  return personalizedCampReasonsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCampReasonsPrompt',
  input: {schema: PersonalizedCampReasonsInputSchema},
  output: {schema: PersonalizedCampReasonsOutputSchema},
  prompt: `You are an expert career counselor specializing in FutureSkills Camp.  A prospective student has provided the following information about themselves:

Age: {{{age}}}
Current Skills: {{{currentSkills}}}
Experience: {{{experience}}}

Based on this information, provide personalized reasons why FutureSkills Camp is uniquely suited to their individual needs and career aspirations. Focus on the unique value proposition of the camp, and how it bridges their skills gap. Provide the reasons as a single paragraph.`, 
});

const personalizedCampReasonsFlow = ai.defineFlow(
  {
    name: 'personalizedCampReasonsFlow',
    inputSchema: PersonalizedCampReasonsInputSchema,
    outputSchema: PersonalizedCampReasonsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

import { personalizedCampReasons, PersonalizedCampReasonsInput } from '@/ai/flows/personalized-camp-reasons';
import { z } from 'zod';

const formSchema = z.object({
  age: z.coerce.number().min(10, 'Age must be at least 10.').max(100, 'Age must be 100 or less.'),
  currentSkills: z.string().min(10, 'Please describe your skills in at least 10 characters.'),
  experience: z.string().min(10, 'Please describe your experience in at least 10 characters.'),
});

export type State = {
  message?: string | null;
  reasons?: string | null;
  errors?: {
    age?: string[];
    currentSkills?: string[];
    experience?: string[];
    _form?: string[];
  };
  timestamp?: number;
};

export async function getPersonalizedReasons(prevState: State | undefined, formData: FormData): Promise<State> {
  const validatedFields = formSchema.safeParse({
    age: formData.get('age'),
    currentSkills: formData.get('currentSkills'),
    experience: formData.get('experience'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your inputs.',
      timestamp: Date.now(),
    };
  }

  try {
    const result = await personalizedCampReasons(validatedFields.data as PersonalizedCampReasonsInput);
    if (result.reasons) {
        return { message: 'Success!', reasons: result.reasons, timestamp: Date.now() };
    } else {
        return { 
          message: 'Could not generate personalized reasons. Please try again.',
          errors: {_form: ['The AI model could not generate a response. Please try modifying your input.']},
          timestamp: Date.now(),
        };
    }
  } catch (error) {
    console.error(error);
    return { 
      message: 'An unexpected error occurred on the server.',
      errors: {_form: ['An unexpected error occurred. Please try again later.']},
      timestamp: Date.now(),
    };
  }
}

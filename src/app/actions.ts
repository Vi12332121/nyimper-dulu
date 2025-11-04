
'use server';

import { personalizedCampReasons, PersonalizedCampReasonsInput } from '@/ai/flows/personalized-camp-reasons';
import { z } from 'zod';
import { getFirebaseAdmin } from '@/firebase/server-init';
import { revalidatePath } from 'next/cache';
import { FieldValue } from 'firebase-admin/firestore';
import { headers } from 'next/headers';
import { getAuth } from 'firebase-admin/auth';

const formSchema = z.object({
  age: z.coerce.number().min(10, 'Umur harus minimal 10 tahun.').max(100, 'Umur maksimal 100 tahun.'),
  currentSkills: z.string().min(10, 'Harap jelaskan keahlian Anda setidaknya dalam 10 karakter.'),
  experience: z.string().min(10, 'Harap jelaskan pengalaman Anda setidaknya dalam 10 karakter.'),
});

export type PersonalizedReasonsState = {
  message?: string | null;
  reasons?: string | null;
  errors?: {
    age?: string[];
    currentSkills?: string[];
    experience?: string[];
    _form?: string[];
  };
};

export async function getPersonalizedReasons(prevState: PersonalizedReasonsState | undefined, formData: FormData): Promise<PersonalizedReasonsState> {
  const validatedFields = formSchema.safeParse({
    age: formData.get('age'),
    currentSkills: formData.get('currentSkills'),
    experience: formData.get('experience'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validasi gagal. Silakan periksa masukan Anda.',
    };
  }

  try {
    const result = await personalizedCampReasons(validatedFields.data as PersonalizedCampReasonsInput);
    if (result.reasons) {
        return { message: 'Sukses!', reasons: result.reasons };
    } else {
        return { 
          message: 'Tidak dapat menghasilkan alasan yang dipersonalisasi. Silakan coba lagi.',
          errors: {_form: ['Model AI tidak dapat menghasilkan respons. Coba ubah masukan Anda.']},
        };
    }
  } catch (error) {
    console.error(error);
    return { 
      message: 'Terjadi kesalahan tak terduga di server.',
      errors: {_form: ['Terjadi kesalahan tak terduga. Silakan coba lagi nanti.']},
    };
  }
}

'use server';

import { getFirebaseAdmin } from '@/firebase/server-init';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const loginSchema = z.object({
  email: z.string().email("Alamat email tidak valid."),
  password: z.string().min(1, "Kata sandi wajib diisi."),
});

export type LoginState = {
  errors?: {
    email?: string[];
    password?: string[];
    _form?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function loginAdmin(prevState: LoginState | undefined, formData: FormData): Promise<LoginState> {
  const validatedFields = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validasi gagal. Silakan periksa masukan Anda.',
      success: false,
    };
  }

  // NOTE: Firebase Admin SDK does not have a method to sign in a user directly
  // like the client SDK's signInWithEmailAndPassword.
  // The login flow must be handled on the client-side.
  // This server action is a placeholder and will always return a message
  // indicating that login should be handled on the client.

  return {
    errors: { _form: ['Fungsi login harus dijalankan di sisi klien.'] },
    message: 'Login harus ditangani di sisi klien untuk keamanan.',
    success: false,
  };
}

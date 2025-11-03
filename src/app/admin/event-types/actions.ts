
'use server';

import { z } from 'zod';
import { serverTimestamp } from 'firebase/firestore';
import { getFirebaseAdmin } from '@/firebase/server-init';
import { revalidatePath } from 'next/cache';

// NOTE: This file is currently not in use.
// The logic has been moved to the client-side in `src/app/admin/event-types/page.tsx`
// to work around potential server-side permission issues.
// This file is kept for reference and potential future use if the backend strategy changes.

const eventTypeSchema = z.object({
  name: z.string().min(3, "Nama jenis acara minimal 3 karakter."),
  description: z.string().min(10, "Deskripsi minimal 10 karakter."),
});

export type State = {
  errors?: {
    name?: string[];
    description?: string[];
    _form?: string[];
  };
  message?: string | null;
};

export async function addEventType(prevState: State | undefined, formData: FormData): Promise<State> {
  // This function is disabled. See note above.
  return {
    errors: { _form: ['Fungsi ini dinonaktifkan.'] },
    message: 'Operasi tidak diizinkan dari server.',
  };
}


export async function deleteEventType(id: string) {
    // This function is disabled. See note above.
    return { success: false, message: 'Fungsi ini dinonaktifkan.' };
}


'use server';

import { z } from 'zod';
import { addDoc, collection, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { getSdks } from '@/firebase';
import { revalidatePath } from 'next/cache';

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
  const validatedFields = eventTypeSchema.safeParse({
    name: formData.get('name'),
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validasi gagal.',
    };
  }

  const { firestore } = getSdks();
  const eventTypesCollection = collection(firestore, 'event-types');

  try {
    await addDoc(eventTypesCollection, {
      ...validatedFields.data,
      createdAt: serverTimestamp(),
    });
    
    revalidatePath('/admin/event-types');

    return {
      message: `Jenis acara "${validatedFields.data.name}" berhasil dibuat.`,
    };
  } catch (e: any) {
    console.error(e);
    return {
      errors: { _form: ['Gagal menyimpan jenis acara ke database.'] },
      message: 'Terjadi kesalahan server.',
    };
  }
}


export async function deleteEventType(id: string) {
    const { firestore } = getSdks();
    if (!id) {
        return { success: false, message: 'ID tidak ditemukan.' };
    }
    try {
        await deleteDoc(doc(firestore, 'event-types', id));
        revalidatePath('/admin/event-types');
        return { success: true, message: 'Jenis acara berhasil dihapus.' };
    } catch (error) {
        console.error("Gagal menghapus jenis acara: ", error);
        return { success: false, message: 'Gagal menghapus jenis acara.' };
    }
}

    
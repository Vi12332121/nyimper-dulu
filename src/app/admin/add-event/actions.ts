
'use server';

import { z } from 'zod';
import { serverTimestamp } from 'firebase/firestore';
import { getFirebaseAdmin } from '@/firebase/server-init';
import { revalidatePath } from 'next/cache';

const eventSchema = z.object({
  name: z.string().min(3, "Nama acara minimal 3 karakter."),
  description: z.string().min(10, "Deskripsi lengkap minimal 10 karakter."),
  imageUrl: z.string().url("URL gambar tidak valid.").min(1, "URL gambar wajib diisi."),
  startDate: z.string(),
  endDate: z.string(),
  duration: z.string(),
  location: z.string(),
  maxCapacity: z.coerce.number().min(1),
  instructorsNeeded: z.coerce.number().min(1),
  registrationOpenDate: z.string(),
  registrationCloseDate: z.string(),
  price: z.coerce.number().min(0),
  category: z.string(),
  tags: z.string().optional(),
});

export type State = {
  errors?: {
    [key: string]: string[] | undefined;
     _form?: string[];
  };
  message?: string | null;
};

export async function addEvent(prevState: State | undefined, formData: FormData): Promise<State> {
  const validatedFields = eventSchema.safeParse({
    name: formData.get('name'),
    description: formData.get('description'),
    imageUrl: formData.get('imageUrl'),
    startDate: formData.get('startDate'),
    endDate: formData.get('endDate'),
    duration: formData.get('duration'),
    location: formData.get('location'),
    maxCapacity: formData.get('maxCapacity'),
    instructorsNeeded: formData.get('instructorsNeeded'),
    registrationOpenDate: formData.get('registrationOpenDate'),
    registrationCloseDate: formData.get('registrationCloseDate'),
    price: formData.get('price'),
    category: formData.get('category'),
    tags: formData.get('tags'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validasi gagal. Silakan periksa kembali masukan Anda.',
    };
  }

  const { firestore } = getFirebaseAdmin();
  const eventCollection = firestore.collection('events');

  try {
    const eventData = {
        ...validatedFields.data,
        tags: validatedFields.data.tags?.split(',').map(tag => tag.trim()).filter(tag => tag) || [],
        status: 'Akan Datang',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    };
    
    await eventCollection.add(eventData);
    
    revalidatePath('/admin/events');

    return {
      message: `Acara "${validatedFields.data.name}" berhasil dibuat.`,
    };
  } catch (e: any) {
    console.error(e);
    return {
      errors: { _form: ['Gagal menyimpan acara ke database.'] },
      message: 'Terjadi kesalahan server saat membuat acara.',
    };
  }
}

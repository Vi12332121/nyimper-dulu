
'use server';

import { getFirebaseAdmin } from '@/firebase/server-init';
import { v4 as uuidv4 } from 'uuid';
import { firebaseConfig } from '@/firebase/config';
import { revalidatePath } from 'next/cache';

export async function uploadPaymentProof(formData: FormData): Promise<{ success: boolean; url?: string; message?: string }> {
  try {
    const file = formData.get('file') as File;
    const registrationId = formData.get('registrationId') as string;

    if (!file) {
      return { success: false, message: 'File tidak ditemukan.' };
    }
    if (!registrationId) {
      return { success: false, message: 'ID Pendaftaran tidak ditemukan.' };
    }
    
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return { success: false, message: 'Jenis file tidak valid. Hanya JPEG, PNG, dan WebP yang diizinkan.' };
    }

    const maxFileSize = 2 * 1024 * 1024; // 2 MB
    if (file.size > maxFileSize) {
        return { success: false, message: 'Ukuran file terlalu besar. Maksimal 2 MB.' };
    }

    const { storage, firestore } = getFirebaseAdmin();
    const bucket = storage.bucket(firebaseConfig.storageBucket);

    const fileExtension = file.name.split('.').pop();
    const fileName = `BuktiPembayaran/${registrationId}/${uuidv4()}.${fileExtension}`;
    
    const buffer = Buffer.from(await file.arrayBuffer());

    const fileUpload = bucket.file(fileName);

    await fileUpload.save(buffer, {
      metadata: {
        contentType: file.type,
      },
    });
    
    await fileUpload.makePublic();

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;

    // Update the registration document
    const registrationRef = firestore.collection('registrations').doc(registrationId);
    await registrationRef.update({
        paymentProofUrl: publicUrl,
        status: 'pending-confirmation', // Update status to indicate proof is uploaded
        paymentStatus: 'processing', // or a similar status
        paymentProofUploadedAt: new Date(),
    });

    revalidatePath(`/payment/${registrationId}`);
    revalidatePath('/admin/registrations');

    return { success: true, url: publicUrl };

  } catch (error: any) {
    console.error('Gagal mengunggah bukti pembayaran:', error);
    return { success: false, message: error.message || 'Terjadi kesalahan di server saat mengunggah file.' };
  }
}

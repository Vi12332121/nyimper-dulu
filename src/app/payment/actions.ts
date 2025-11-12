
'use server';

import { getFirebaseAdmin } from '@/firebase/server-init';
import { v4 as uuidv4 } from 'uuid';
import { firebaseConfig } from '@/firebase/config';
import { revalidatePath } from 'next/cache';

// Using require for better compatibility in Next.js server environment
const Xendit = require('xendit-node');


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

export async function createXenditInvoice(registrationId: string): Promise<{ success: boolean; invoiceUrl?: string; message?: string }> {
    if (!process.env.XENDIT_SECRET_KEY) {
        return { success: false, message: 'Kunci API Xendit tidak dikonfigurasi di server.' };
    }

    const { firestore } = getFirebaseAdmin();

    try {
        // 1. Fetch registration data
        const registrationRef = firestore.collection('registrations').doc(registrationId);
        const registrationDoc = await registrationRef.get();

        if (!registrationDoc.exists) {
            return { success: false, message: 'Data pendaftaran tidak ditemukan.' };
        }
        const registrationData = registrationDoc.data();
        if (!registrationData) {
            return { success: false, message: 'Data pendaftaran tidak valid.' };
        }
        
        // 2. Initialize Xendit Invoice service
        const xenditClient = new Xendit({
            secretKey: process.env.XENDIT_SECRET_KEY,
        });

        const { Invoice } = xenditClient;
        const invoiceService = new Invoice({});


        // 3. Create invoice payload
        const invoicePayload = {
            externalId: registrationId,
            amount: registrationData.totalAmount,
            description: `Pembayaran untuk ${registrationData.eventName}`,
            customer: {
                given_names: registrationData.parentName,
                email: registrationData.parentEmail,
                mobile_number: registrationData.parentPhone,
            },
            items: [
                {
                    name: `Biaya Camp: ${registrationData.eventName}`,
                    quantity: 1,
                    price: registrationData.eventPrice,
                },
                {
                    name: 'Biaya Pendaftaran',
                    quantity: 1,
                    price: registrationData.registrationFee,
                }
            ],
            successRedirectUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/${registrationId}?status=success`,
            failureRedirectUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/${registrationId}?status=failed`,
        };

        // 4. Create invoice in Xendit
        const invoice = await invoiceService.createInvoice({ data: invoicePayload });

        // 5. Update Firestore document with invoice ID
        await registrationRef.update({
            xenditInvoiceId: invoice.id,
            xenditInvoiceUrl: invoice.invoiceUrl,
        });

        // 6. Return invoice URL
        return { success: true, invoiceUrl: invoice.invoiceUrl };

    } catch (error: any) {
        console.error('Gagal membuat invoice Xendit:', error);
        return { success: false, message: error.message || 'Terjadi kesalahan di server saat membuat invoice.' };
    }
}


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

export async function createXenditInvoice(registrationId: string): Promise<{ success: boolean; invoiceUrl?: string; message?: string }> {
    const secretKey = process.env.XENDIT_SECRET_KEY;
    if (!secretKey) {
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
        
        // 2. Prepare for API call
        const xenditUrl = 'https://api.xendit.co/v2/invoices';
        const basicAuth = Buffer.from(`${secretKey}:`).toString('base64');
        
        // 3. Create invoice payload
        const invoicePayload = {
            external_id: registrationId,
            amount: registrationData.totalAmount,
            description: `Pembayaran untuk ${registrationData.eventName}`,
            customer: {
                given_name: registrationData.parentName,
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
            success_redirect_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/${registrationId}?status=success`,
            failure_redirect_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/${registrationId}?status=failed`,
        };

        // 4. Create invoice in Xendit using fetch
        const response = await fetch(xenditUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${basicAuth}`,
            },
            body: JSON.stringify(invoicePayload),
        });

        const invoice = await response.json();
        
        if (!response.ok) {
            throw new Error(`Xendit API error: ${invoice.message || response.statusText}`);
        }

        // 5. Update Firestore document with invoice ID
        await registrationRef.update({
            xenditInvoiceId: invoice.id,
            xenditInvoiceUrl: invoice.invoice_url,
        });

        // 6. Return invoice URL
        return { success: true, invoiceUrl: invoice.invoice_url };

    } catch (error: any) {
        console.error('Gagal membuat invoice Xendit:', error);
        return { success: false, message: error.message || 'Terjadi kesalahan di server saat membuat invoice.' };
    }
}

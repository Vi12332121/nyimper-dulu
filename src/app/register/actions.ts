
'use server';

import { z } from 'zod';
import { getFirebaseAdmin } from '@/firebase/server-init';
import { revalidatePath } from 'next/cache';
import { FieldValue } from 'firebase-admin/firestore';

const registrationSchema = z.object({
  eventId: z.string().min(1),
  eventName: z.string().min(1),
  eventPrice: z.coerce.number(),
  userId: z.string().min(1, "User ID wajib diisi"),
  studentName: z.string().min(3, "Nama siswa wajib diisi"),
  studentDob: z.string().min(1, "Tanggal lahir siswa wajib diisi"),
  studentSchool: z.string().optional(),
  studentGrade: z.string().optional(),
  parentName: z.string().min(3, "Nama orang tua wajib diisi"),
  parentEmail: z.string().email("Email orang tua tidak valid"),
  parentPhone: z.string().min(10, "Nomor telepon tidak valid"),
  softSkills: z.array(z.string()).optional(),
});

export type RegistrationState = {
  success: boolean;
  message: string | null;
  errors?: {
    studentName?: string[];
    studentDob?: string[];
    parentName?: string[];
    parentEmail?: string[];
    parentPhone?: string[];
    terms?: string[];
    _form?: string[];
  };
};

export async function createRegistration(prevState: RegistrationState, formData: FormData): Promise<RegistrationState> {
    const validatedFields = registrationSchema.safeParse({
        eventId: formData.get('eventId'),
        eventName: formData.get('eventName'),
        eventPrice: formData.get('eventPrice'),
        userId: formData.get('userId'),
        studentName: formData.get('student-name'),
        studentDob: formData.get('student-dob'),
        studentSchool: formData.get('student-school'),
        studentGrade: formData.get('student-grade'),
        parentName: formData.get('parent-name'),
        parentEmail: formData.get('parent-email'),
        parentPhone: formData.get('parent-phone'),
        softSkills: formData.getAll('soft-skills'),
    });

    if (!validatedFields.success) {
        return {
            success: false,
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Validasi gagal. Silakan periksa masukan Anda.',
        };
    }
    
    if (!formData.get('terms')) {
        return {
            success: false,
            errors: { terms: ['Anda harus menyetujui Syarat & Ketentuan.'] },
            message: 'Persetujuan diperlukan.',
        };
    }

    try {
        const { firestore } = getFirebaseAdmin();
        
        // Fetch registration fee from settings
        const settingsDoc = await firestore.collection('settings').doc('registration').get();
        const registrationFee = settingsDoc.exists ? (settingsDoc.data()?.fee || 0) : 0;
        
        const totalAmount = validatedFields.data.eventPrice + registrationFee;
        
        const registrationData = {
            ...validatedFields.data,
            registrationFee: registrationFee,
            totalAmount: totalAmount,
            status: 'pending-payment',
            paymentStatus: 'unpaid',
            createdAt: FieldValue.serverTimestamp(),
        };

        const docRef = await firestore.collection('registrations').add(registrationData);

        revalidatePath('/admin/registrations');

        // Here you would typically redirect to a payment page, e.g., using Midtrans, Xendit, etc.
        // For now, we'll just return a success state.
        // The new registration ID is in docRef.id
        return { success: true, message: `Pendaftaran berhasil! Lanjutkan ke pembayaran. ID Pendaftaran: ${docRef.id}` };

    } catch (error) {
        console.error("Error creating registration:", error);
        // The error will likely be a Firestore permission error, which is caught on the client
        // but we return a generic message here as a fallback.
        let errorMessage = 'Gagal membuat pendaftaran.';
        if (error instanceof Error && error.message.includes('permission-denied')) {
            errorMessage = 'Akses ditolak. Pastikan Anda sudah masuk dan memiliki izin yang benar.';
        }
        return { success: false, message: errorMessage, errors: {_form: ['Terjadi kesalahan pada server.']} };
    }
}

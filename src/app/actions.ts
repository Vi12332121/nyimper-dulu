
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

const registrationSchema = z.object({
  eventId: z.string().min(1),
  eventName: z.string().min(1),
  eventPrice: z.coerce.number(),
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
    const headersList = headers();
    const idToken = headersList.get('X-Firebase-AppCheck');
    
    if (!idToken) {
        return { success: false, message: "Akses ditolak. Token tidak ditemukan.", errors: {_form: ["Anda harus masuk untuk mendaftar."]} };
    }

    let decodedToken;
    try {
        const adminAuth = getAuth(getFirebaseAdmin().app);
        decodedToken = await adminAuth.verifyIdToken(idToken);
    } catch (error) {
        console.error("Error verifying token:", error);
        return { success: false, message: "Akses ditolak. Token tidak valid.", errors: {_form: ["Sesi Anda tidak valid. Silakan masuk kembali."]} };
    }
    
    const userId = decodedToken.uid;
    
    const validatedFields = registrationSchema.safeParse({
        eventId: formData.get('eventId'),
        eventName: formData.get('eventName'),
        eventPrice: formData.get('eventPrice'),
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
            userId: userId,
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
        return { success: false, message: 'Gagal membuat pendaftaran.', errors: {_form: ['Terjadi kesalahan pada server.']} };
    }
}

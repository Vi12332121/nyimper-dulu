
'use server';

import { getFirebaseAdmin } from '@/firebase/server-init';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { FieldValue } from 'firebase-admin/firestore';

const addUserSchema = z.object({
  firstName: z.string().min(1, "Nama depan wajib diisi."),
  lastName: z.string().min(1, "Nama belakang wajib diisi."),
  email: z.string().email("Alamat email tidak valid."),
  password: z.string().min(6, "Kata sandi minimal 6 karakter."),
  role: z.string().min(1, "Peran harus dipilih."),
});

export type AddUserState = {
  errors?: {
    firstName?: string[];
    lastName?: string[];
    email?: string[];
    password?: string[];
    role?: string[];
    _form?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function addUser(formData: z.infer<typeof addUserSchema>): Promise<AddUserState> {
  const validatedFields = addUserSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validasi gagal. Silakan periksa masukan Anda.',
      success: false,
    };
  }

  const { auth, firestore } = getFirebaseAdmin();
  const { email, password, firstName, lastName, role } = validatedFields.data;

  try {
    // 1. Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: `${firstName} ${lastName}`,
      emailVerified: false, 
    });

    // 2. Set custom claims for the role
    await auth.setCustomUserClaims(userRecord.uid, { roles: [role] });

    // 3. Create user profile in Firestore
    const userProfile = {
      firebaseUid: userRecord.uid,
      firstName,
      lastName,
      email,
      roles: [role],
      userType: 'admin',
      createdAt: FieldValue.serverTimestamp(),
    };
    await firestore.collection('users').doc(userRecord.uid).set(userProfile);

    revalidatePath('/admin/users');

    return {
      success: true,
      message: 'Pengguna berhasil dibuat.',
    };
  } catch (error: any) {
    let errorMessage = 'Terjadi kesalahan di server.';
    if (error.code === 'auth/email-already-exists') {
      errorMessage = 'Email ini sudah digunakan oleh pengguna lain.';
      return {
        errors: { email: [errorMessage], _form: [errorMessage] },
        message: errorMessage,
        success: false,
      };
    }
    console.error('Gagal membuat pengguna:', error);
    return {
      errors: { _form: [errorMessage] },
      message: errorMessage,
      success: false,
    };
  }
}

export async function deleteUser(userId: string): Promise<{ success: boolean, message: string }> {
    const { auth, firestore } = getFirebaseAdmin();

    try {
        // Delete from Firestore first
        await firestore.collection('users').doc(userId).delete();

        // Then delete from Firebase Auth
        await auth.deleteUser(userId);

        revalidatePath('/admin/users');
        return { success: true, message: 'Pengguna berhasil dihapus.' };
    } catch (error: any) {
        console.error('Gagal menghapus pengguna:', error);
        let message = 'Terjadi kesalahan saat menghapus pengguna.';
        if (error.code === 'auth/user-not-found') {
            message = 'Pengguna tidak ditemukan di Firebase Authentication.';
        }
        return { success: false, message: message };
    }
}

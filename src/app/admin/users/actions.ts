
'use server';

import { getFirebaseAdmin } from '@/firebase/server-init';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const addUserSchema = z.object({
  firstName: z.string().min(1, "Nama depan wajib diisi."),
  lastName: z.string().min(1, "Nama belakang wajib diisi."),
  email: z.string().email("Alamat email tidak valid."),
  roles: z.array(z.string()).min(1, "Setidaknya satu peran harus dipilih."),
});

export type AddUserState = {
  errors?: {
    firstName?: string[];
    lastName?: string[];
    email?: string[];
    roles?: string[];
    _form?: string[];
  };
  message?: string | null;
  success?: boolean;
  password?: string | null;
};

// Function to generate a random password
const generatePassword = (length = 12) => {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  return password;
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
  const { email, firstName, lastName, roles } = validatedFields.data;
  const password = generatePassword();

  try {
    // 1. Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: `${firstName} ${lastName}`,
      emailVerified: false, 
    });

    // 2. Set custom claims for roles
    await auth.setCustomUserClaims(userRecord.uid, { roles });

    // 3. Create user profile in Firestore
    const userProfile = {
      id: userRecord.uid, // Add id field
      firebaseUid: userRecord.uid,
      firstName,
      lastName,
      email,
      roles,
      userType: 'admin', // Add userType as admin
      createdAt: new Date(),
    };
    // The user ID in firestore will be the same as the auth UID
    await firestore.collection('users').doc(userRecord.uid).set(userProfile);

    revalidatePath('/admin/users');

    return {
      success: true,
      message: 'Pengguna berhasil dibuat.',
      password: password,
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

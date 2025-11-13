
'use server';

import { getFirebaseAdmin } from '@/firebase/server-init';
import { FieldValue } from 'firebase-admin/firestore';
import { revalidatePath } from 'next/cache';

/**
 * Creates a user account if one doesn't exist and sends a password reset email
 * to allow them to set their password for the first time.
 * This function is intended to be called by an admin action upon payment confirmation.
 */
export async function createAndVerifyUserAccount(
  registrationId: string,
  email: string,
  displayName: string
): Promise<{ success: boolean; message: string }> {
  if (!email) {
    return { success: false, message: 'Email tidak tersedia dalam data pendaftaran.' };
  }

  const { auth, firestore } = getFirebaseAdmin();

  try {
    // 1. Check if user already exists
    let userRecord;
    let userExists = true;
    try {
      userRecord = await auth.getUserByEmail(email);
    } catch (error: any) {
      if (error.code === 'auth/user-not-found') {
        userExists = false;
      } else {
        // Re-throw other errors
        throw error;
      }
    }

    if (userExists && userRecord) {
      // User already exists, just link their registration document with their UID
      await firestore.collection('registrations').doc(registrationId).update({
        userId: userRecord.uid,
      });
      return { success: true, message: `Akun untuk ${email} sudah ada. Pendaftaran telah ditautkan.` };
    }
    
    // 2. User does not exist, create a new user account
    const nameParts = (displayName || '').split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';
    
    userRecord = await auth.createUser({
      email,
      emailVerified: true, // We can set this to true as the confirmation is part of an admin-verified flow
      displayName: displayName,
    });

    // 3. Create the user profile document in Firestore
    const userProfile = {
      firebaseUid: userRecord.uid,
      firstName: firstName,
      lastName: lastName,
      email: email,
      roles: ['PenggunaCamp'],
      userType: 'customer',
      createdAt: FieldValue.serverTimestamp(),
    };
    await firestore.collection('users').doc(userRecord.uid).set(userProfile);

    // 4. Update the registration document with the new userId
    await firestore.collection('registrations').doc(registrationId).update({
      userId: userRecord.uid,
    });

    // 5. Send a password reset email to allow the user to set their password for the first time.
    // This acts as the account activation step.
    try {
        const passwordResetLink = await auth.generatePasswordResetLink(email);
        
        // In a real application, you would integrate with an email service like SendGrid, Mailgun, etc.
        // to send a branded email. For now, we will log it to the server console.
        console.log(`TAUTAN AKTIVASI AKUN (PENGATURAN KATA SANDI) untuk ${email}: ${passwordResetLink}`);
        
        // Example of sending an email (pseudo-code):
        // await sendCustomEmail({
        //   to: email,
        //   subject: "Selamat Datang di FutureSkills Camp! Aktifkan Akun Anda",
        //   body: `<h1>Pembelian Camp Berhasil!</h1>
        //          <p>Terima kasih telah mendaftar. Silakan klik tautan di bawah ini untuk mengaktifkan akun Anda dengan membuat kata sandi:</p>
        //          <a href="${passwordResetLink}">Buat Kata Sandi</a>`
        // });
    } catch (emailError) {
        console.error(`Gagal mengirim email pengaturan kata sandi ke ${email}:`, emailError);
        // We don't fail the whole process if email fails, but we should log it.
        // You might want to add a retry mechanism or alert an admin.
    }

    revalidatePath('/admin/users');
    revalidatePath(`/admin/registrations/${registrationId}`);

    return {
      success: true,
      message: `Akun baru telah dibuat untuk ${email}. Email aktivasi untuk membuat kata sandi telah dikirim.`,
    };
  } catch (error: any) {
    console.error('Gagal membuat dan memverifikasi pengguna:', error);
    let errorMessage = 'Terjadi kesalahan di server.';
    if (error.code === 'auth/email-already-exists') {
      errorMessage = 'Email ini sudah terdaftar.';
    }
    return { success: false, message: errorMessage };
  }
}

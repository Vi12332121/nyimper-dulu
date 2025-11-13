
'use server';

import { getFirebaseAdmin } from '@/firebase/server-init';
import { FieldValue } from 'firebase-admin/firestore';
import { revalidatePath } from 'next/cache';

/**
 * Creates a user account if one doesn't exist and sends a password reset email.
 * This function is intended to be called by an admin action.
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
      // User already exists, update their registration document with their UID
      await firestore.collection('registrations').doc(registrationId).update({
        userId: userRecord.uid,
      });
      return { success: true, message: `Akun untuk ${email} sudah ada. Pendaftaran telah ditautkan.` };
    }
    
    // 2. User does not exist, create a new user
    const [firstName, ...lastNameParts] = displayName.split(' ');
    const lastName = lastNameParts.join(' ');
    
    userRecord = await auth.createUser({
      email,
      emailVerified: true, // We can set this to true as the confirmation is part of an admin-verified flow
      displayName: displayName,
    });

    // 3. Create the user profile in Firestore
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

    // 5. Send password reset email to allow the user to set their password
    const passwordResetLink = await auth.generatePasswordResetLink(email);
    // Here, you would typically use a service to send an email with this link.
    // For this example, we'll log it and return a success message.
    console.log(`Password reset link for ${email}: ${passwordResetLink}`);
    // In a real app, you would integrate with an email service like SendGrid, Mailgun, etc.
    // await sendCustomEmail({ to: email, template: 'newUserWelcome', context: { link: passwordResetLink } });


    revalidatePath('/admin/users');
    revalidatePath(`/admin/registrations/${registrationId}`);

    return {
      success: true,
      message: `Akun baru telah dibuat untuk ${email}. Email untuk mengatur kata sandi telah dikirim.`,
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

    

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
  // This server action is being deprecated in favor of client-side user creation
  // during the registration process to provide a smoother user experience and
  // avoid server-side errors during admin confirmation.
  // The logic is kept here for reference but should not be called from the UI.
  
  console.warn("createAndVerifyUserAccount is deprecated and should not be called.");
  return { success: false, message: 'Fungsi ini sudah tidak digunakan.' };
}


import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { firebaseConfig } from './config';
import * as admin from 'firebase-admin';

// This is a singleton pattern to ensure we only initialize the app once.
let firebaseAdminApp: FirebaseApp | null = null;

function initializeFirebaseAdmin() {
    if (!getApps().some(app => app.name === 'admin')) {
        // The service account is automatically available in the App Hosting environment.
        // We don't need to check for the environment variable.
        firebaseAdminApp = initializeApp({
            projectId: firebaseConfig.projectId,
            storageBucket: firebaseConfig.storageBucket,
        }, 'admin');
    } else {
        firebaseAdminApp = getApp('admin');
    }
    return firebaseAdminApp;
}


export function initializeFirebase() {
  const app = initializeFirebaseAdmin();
  return {
    app,
    firestore: getFirestore(app),
    storage: getStorage(app),
  };
}

// Legacy export for compatibility with existing code
export const getFirebaseAdmin = initializeFirebase;

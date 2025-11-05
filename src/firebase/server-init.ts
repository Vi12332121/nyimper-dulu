
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { firebaseConfig } from './config';
import * as admin from 'firebase-admin';

// This is a singleton pattern to ensure we only initialize the app once.
let firebaseAdminApp: FirebaseApp | null = null;

function initializeFirebaseAdmin() {
    if (!getApps().some(app => app.name === 'admin')) {
        const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
            ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
            : undefined;

        if (serviceAccount) {
            firebaseAdminApp = initializeApp({
                credential: admin.credential.cert(serviceAccount),
                projectId: firebaseConfig.projectId,
                storageBucket: firebaseConfig.storageBucket,
            }, 'admin');
        } else {
            console.warn("FIREBASE_SERVICE_ACCOUNT_KEY is not set. Using default credentials for Admin SDK. Uploads might fail.");
             // For server-side rendering in environments without the service key,
            // we can still initialize to access services that don't require auth (like public reads)
            // or if ADC (Application Default Credentials) are configured.
            firebaseAdminApp = initializeApp({
                projectId: firebaseConfig.projectId,
                storageBucket: firebaseConfig.storageBucket,
            }, 'admin');
        }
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

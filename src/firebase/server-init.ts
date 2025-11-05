
import { initializeApp, getApps, getApp, type FirebaseApp, type AppOptions } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { firebaseConfig } from './config';
import * as admin from 'firebase-admin';

// This is a singleton pattern to ensure we only initialize the app once.
let firebaseAdminApp: FirebaseApp | null = null;

function initializeFirebaseAdmin() {
    if (!getApps().some(app => app.name === 'admin')) {
        let appOptions: AppOptions = {
            projectId: firebaseConfig.projectId,
            storageBucket: firebaseConfig.storageBucket,
        };

        // Try to get service account from environment variables
        if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
            try {
                const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
                appOptions.credential = admin.credential.cert(serviceAccount);
            } catch (e) {
                console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY. Initializing with default credentials.", e);
            }
        } else {
            console.warn("FIREBASE_SERVICE_ACCOUNT_KEY is not set. Using default credentials for Admin SDK. Certain operations like file uploads might fail if not in a managed environment.");
        }
        
        firebaseAdminApp = initializeApp(appOptions, 'admin');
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


import { initializeApp, getApps, getApp, type FirebaseApp, type AppOptions } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { firebaseConfig } from './config';
import * as admin from 'firebase-admin';

// This is a singleton pattern to ensure we only initialize the app once.
let firebaseAdminApp: FirebaseApp | null = null;

function initializeFirebaseAdmin() {
    // If the app is already initialized, return it.
    if (getApps().some(app => app.name === 'admin')) {
        return getApp('admin');
    }

    const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

    let appOptions: AppOptions = {
        projectId: firebaseConfig.projectId,
        storageBucket: firebaseConfig.storageBucket, // Explicitly set the storage bucket
    };

    if (serviceAccountKey) {
        try {
            // The service account key is a stringified JSON. It needs to be parsed.
            const serviceAccount = JSON.parse(serviceAccountKey);
            appOptions.credential = admin.credential.cert(serviceAccount);
        } catch (e) {
            console.error("====================================================================");
            console.error("!!! FIREBASE ADMIN SDK INITIALIZATION ERROR !!!");
            console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY.");
            console.error("Ensure it's the complete, valid JSON string from your service account file.");
            console.error("Original Error:", e);
            console.error("====================================================================");
            // Proceed without credentials, which will likely cause auth-dependent operations to fail.
        }
    } else {
        console.warn("====================================================================");
        console.warn("!!! FIREBASE ADMIN SDK WARNING !!!");
        console.warn("FIREBASE_SERVICE_ACCOUNT_KEY is not set in your .env file.");
        console.warn("Using Application Default Credentials (ADC).");
        console.warn("File uploads and other admin operations may fail if not in a managed Google Cloud environment or if gcloud auth is not configured locally.");
        console.warn("====================================================================");
        // No explicit credential, Firebase Admin SDK will try to use ADC.
    }
    
    // Initialize the app with the options and a unique name.
    firebaseAdminApp = initializeApp(appOptions, 'admin');
    return firebaseAdminApp;
}


export function getFirebaseAdmin() {
  const app = initializeFirebaseAdmin();
  return {
    app,
    firestore: getFirestore(app),
    storage: getStorage(app),
  };
}

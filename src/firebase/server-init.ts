
import { initializeApp, getApps, getApp, type FirebaseApp, type AppOptions } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { firebaseConfig } from './config';
import * as admin from 'firebase-admin';
import 'dotenv/config';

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
        storageBucket: firebaseConfig.storageBucket,
    };

    if (serviceAccountKey) {
        try {
            // The service account key is a stringified JSON. It needs to be parsed.
            const serviceAccount = JSON.parse(serviceAccountKey);
            appOptions.credential = admin.credential.cert(serviceAccount);
        } catch (e) {
            console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY. Ensure it's a valid JSON string.", e);
            // If parsing fails, we proceed without credentials, relying on ADC.
            // This will likely fail in local development if ADC isn't set up, but will work in a managed environment.
        }
    } else {
        console.warn("FIREBASE_SERVICE_ACCOUNT_KEY is not set. Using Application Default Credentials (ADC) for Admin SDK. File uploads may fail if not in a managed Google Cloud environment or if gcloud auth is not configured locally.");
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

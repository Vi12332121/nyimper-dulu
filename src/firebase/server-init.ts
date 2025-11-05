
import { initializeApp, getApps, getApp, type FirebaseApp, type AppOptions } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { firebaseConfig } from './config';
import * as admin from 'firebase-admin';

// This is a singleton pattern to ensure we only initialize the app once.
let firebaseAdminApp: FirebaseApp | null = null;

function initializeFirebaseAdmin() {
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
            const serviceAccount = JSON.parse(serviceAccountKey);
            appOptions.credential = admin.credential.cert(serviceAccount);
        } catch (e) {
            console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY. Ensure it's a valid JSON string.", e);
            // Fallback to default credentials if parsing fails
        }
    } else {
        console.warn("FIREBASE_SERVICE_ACCOUNT_KEY is not set. Using default credentials for Admin SDK. File uploads may fail if not in a managed cloud environment.");
    }
    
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

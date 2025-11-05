
import { initializeApp, getApps, getApp, type FirebaseApp, type AppOptions } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { firebaseConfig } from './config';
import * as admin from 'firebase-admin';

// This is a singleton pattern to ensure we only initialize the app once.
let firebaseAdminApp: FirebaseApp | null = null;

function initializeFirebaseAdmin() {
    if (getApps().some(app => app.name === 'admin')) {
        return getApp('admin');
    }

    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (projectId && clientEmail && privateKey) {
        const adminConfig: AppOptions = {
            credential: admin.credential.cert({
                projectId: projectId,
                clientEmail: clientEmail,
                privateKey: privateKey,
            }),
            projectId: projectId,
            storageBucket: firebaseConfig.storageBucket,
        };
        
        console.log("Initializing Firebase Admin SDK with explicit service account and bucket.");
        firebaseAdminApp = initializeApp(adminConfig, 'admin');
    } else {
        console.warn("====================================================================");
        console.warn("!!! FIREBASE ADMIN SDK WARNING !!!");
        console.warn("One or more of FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY are not set in your .env file.");
        console.warn("Attempting to use Application Default Credentials (ADC).");
        console.warn("File uploads and other admin operations may fail if not in a managed Google Cloud environment or if gcloud auth is not configured locally.");
        console.warn("====================================================================");

        // Fallback to ADC if credentials aren't fully provided
        firebaseAdminApp = initializeApp({
            projectId: firebaseConfig.projectId,
            storageBucket: firebaseConfig.storageBucket,
        }, 'admin');
    }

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

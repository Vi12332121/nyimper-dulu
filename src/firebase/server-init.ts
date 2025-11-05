
import { initializeApp, getApps, getApp, type FirebaseApp, type AppOptions, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { firebaseConfig } from './config';

// This is a singleton pattern to ensure we only initialize the app once.
let firebaseAdminApp: FirebaseApp | null = null;

function initializeFirebaseAdmin() {
    // If the app is already initialized, return it.
    if (getApps().some(app => app.name === 'admin')) {
        return getApp('admin');
    }

    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    // Replace the escaped newlines in the private key
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    let appOptions: AppOptions = {
        projectId: projectId || firebaseConfig.projectId,
        storageBucket: firebaseConfig.storageBucket,
    };

    if (projectId && clientEmail && privateKey) {
        // If all required environment variables for service account are present, use them.
        appOptions.credential = cert({
            projectId,
            clientEmail,
            privateKey,
        });
        console.log("Firebase Admin SDK initialized with Service Account credentials from environment variables.");
    } else {
        // If any of the service account variables are missing, warn the user.
        // The SDK will attempt to use Application Default Credentials (ADC).
        console.warn("====================================================================");
        console.warn("!!! FIREBASE ADMIN SDK WARNING !!!");
        console.warn("One or more of FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY are not set in your .env file.");
        console.warn("Attempting to use Application Default Credentials (ADC).");
        console.warn("File uploads and other admin operations may fail if not in a managed Google Cloud environment or if gcloud auth is not configured locally.");
        console.warn("====================================================================");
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

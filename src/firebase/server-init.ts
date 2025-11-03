'use server';

import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { firebaseConfig } from './config';
import * as admin from 'firebase-admin';

// This is a singleton pattern to ensure we only initialize the app once.
let firebaseAdminApp: FirebaseApp | null = null;

function initializeFirebaseAdmin() {
    if (!getApps().some(app => app.name === 'admin')) {
        if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
            const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
            firebaseAdminApp = initializeApp({
                credential: admin.credential.cert(serviceAccount),
                projectId: firebaseConfig.projectId,
            }, 'admin');
        } else {
             // Fallback for local development or environments without the service account key
            firebaseAdminApp = initializeApp({ projectId: firebaseConfig.projectId }, 'admin');
        }
    } else {
        firebaseAdminApp = getApp('admin');
    }
    return firebaseAdminApp;
}


export function getFirebaseAdmin() {
  const app = initializeFirebaseAdmin();
  return {
    firestore: getFirestore(app),
  };
}

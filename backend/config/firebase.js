import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue, Timestamp } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { readFileSync, existsSync } from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const keyPath = path.resolve(
  process.env.FIREBASE_SERVICE_ACCOUNT_PATH || './serviceAccountKey.json'
);

if (!existsSync(keyPath)) {
  throw new Error(
    `Firebase service account key not found at ${keyPath}. Download it from Firebase Console > Project Settings > Service Accounts.`
  );
}

const serviceAccount = JSON.parse(readFileSync(keyPath, 'utf8'));

const app =
  getApps().length === 0
    ? initializeApp({
        credential: cert(serviceAccount),
      })
    : getApps()[0];

export const db = getFirestore(app);
export const auth = getAuth(app);
export { FieldValue, Timestamp };
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// True only when the VITE_FIREBASE_* environment variables are set
// (locally in .env, on Vercel under Settings > Environment Variables).
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

if (!isFirebaseConfigured) {
  console.error(
    "Firebase config is missing. Add the VITE_FIREBASE_* environment variables and redeploy."
  );
}

// Without a config, getAuth() throws on load and the whole site stays a blank
// white page. Placeholder values keep the site opening; login and admin stay
// unavailable until the real config is added.
const app = initializeApp(
  isFirebaseConfigured
    ? firebaseConfig
    : {
        apiKey: "missing-api-key",
        authDomain: "missing.firebaseapp.com",
        projectId: "missing-project-id",
        appId: "missing-app-id"
      }
);

export const auth = getAuth(app);
export const db = getFirestore(app);

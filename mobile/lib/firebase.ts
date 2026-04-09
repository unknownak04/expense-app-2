import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Same config as the web app
const firebaseConfig = {
  projectId: 'gen-lang-client-0635366225',
  appId: '1:637695702138:web:6b3062d338c286c51c77c3',
  apiKey: 'AIzaSyBuPDnNDaGhGP1YQIvIY5UypIX6rLXoKx0',
  authDomain: 'gen-lang-client-0635366225.firebaseapp.com',
  storageBucket: 'gen-lang-client-0635366225.firebasestorage.app',
  messagingSenderId: '637695702138',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const db = getFirestore(app, 'ai-studio-a0d6bf99-cd51-4c82-ab3c-45bd85af80e0');
export const auth = getAuth(app);

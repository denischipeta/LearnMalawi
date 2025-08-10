// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGb9XnTbGkYpKQXH6pzIo5MfIsGIR2RPw",
  authDomain: "learnmalawi-c0aa7.firebaseapp.com",
  projectId: "learnmalawi-c0aa7",
  storageBucket: "learnmalawi-c0aa7.appspot.com",
  messagingSenderId: "305042911780",
  appId: "1:305042911780:web:7f1bc634156adf6cd7deb1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);

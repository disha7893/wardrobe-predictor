// ─────────────────────────────────────────────────────────────
// src/firebase.js
// Firebase initialization and authentication setup
// ─────────────────────────────────────────────────────────────

import { initializeApp } from "firebase/app";
import {
  getAuth,
  browserLocalPersistence,
  setPersistence
} from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAqXQsWvBE7VAt_xICnWt6qZ1jBJsmua_M",
  authDomain: "digital-wardrobe-2cbb5.firebaseapp.com",
  projectId: "digital-wardrobe-2cbb5",
  storageBucket: "digital-wardrobe-2cbb5.firebasestorage.app",
  messagingSenderId: "98844032435",
  appId: "1:98844032435:web:696279e7ddeeb49bed9fc6",
  measurementId: "G-HDHRK9J1ZV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Keep user logged in after refresh
setPersistence(auth, browserLocalPersistence).catch(console.error);

// Export app
export default app;
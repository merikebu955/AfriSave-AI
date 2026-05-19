import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA9JWBp7NtmMBCB4tEmMy4LtpPuNwd8LFo",
  authDomain: "afrisaveai.firebaseapp.com",
  projectId: "afrisaveai",
  storageBucket: "afrisaveai.firebasestorage.app",
  messagingSenderId: "552356951220",
  appId: "1:552356951220:web:3519ddce4265fc96c853e1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

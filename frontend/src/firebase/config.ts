import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBzGCY3zx41fAvHlC8IxIqG3THIOz0RzIg",
  authDomain: "manufactiq.firebaseapp.com",
  projectId: "manufactiq",
  storageBucket: "manufactiq.firebasestorage.app",
  messagingSenderId: "284275454150",
  appId: "1:284275454150:web:d6b6be971dc691bc52a7c7",
  measurementId: "G-YDQ4LP43MS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Storage (for document uploads)
export const storage = getStorage(app);

export default app;

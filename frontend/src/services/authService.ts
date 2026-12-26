import { auth, db } from "@/firebase/config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

export interface UserData {
  uid: string;
  email: string;
  name: string;
  role: "operator" | "engineer" | "admin";
  avatar?: string;
}

const googleProvider = new GoogleAuthProvider();

// Simple whitelist
const ADMIN_EMAILS = ["shirotprusty4444@gmail.com"];
const ENGINEER_EMAILS = ["cliffordofficial06@gmail.com"];

function getUserRole(email: string): "operator" | "engineer" | "admin" {
  if (ADMIN_EMAILS.includes(email)) return "admin";
  if (ENGINEER_EMAILS.includes(email)) return "engineer";
  return "operator";
}

export const authService = {
  /**
   * Register with email/password
   */
  async register(
    email: string,
    password: string,
    name: string
  ): Promise<UserData> {
    try {
      // Create Firebase user
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      
      // Determine role from email
      const role = getUserRole(email);
      
      // Create Firestore document
      const userData: UserData = {
        uid: cred.user.uid,
        email,
        name,
        role,
      };
      
      await setDoc(doc(db, "users", cred.user.uid), userData);
      return userData;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Login with email/password
   */
  async login(email: string, password: string): Promise<UserData> {
    try {
      // Sign in with Firebase
      const cred = await signInWithEmailAndPassword(auth, email, password);
      
      // Get user data from Firestore
      const docSnap = await getDoc(doc(db, "users", cred.user.uid));
      if (!docSnap.exists()) {
        throw new Error("User profile not found");
      }
      
      return docSnap.data() as UserData;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Login with Google
   */
  async loginWithGoogle(): Promise<UserData> {
    try {
      // Sign in with Google
      const result = await signInWithPopup(auth, googleProvider);
      const email = result.user.email || "";
      const role = getUserRole(email);
      
      // Check if user exists
      const docSnap = await getDoc(doc(db, "users", result.user.uid));
      
      let userData: UserData;
      if (docSnap.exists()) {
        userData = docSnap.data() as UserData;
      } else {
        // Create new user
        userData = {
          uid: result.user.uid,
          email,
          name: result.user.displayName || "User",
          role,
        };
        await setDoc(doc(db, "users", result.user.uid), userData);
      }
      
      return userData;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Logout
   */
  async logout(): Promise<void> {
    await signOut(auth);
  },

  /**
   * Get current user - FAST with timeout
   */
  async getCurrentUser(): Promise<UserData | null> {
    return new Promise((resolve) => {
      // Set timeout to avoid hanging loader
      const timeout = setTimeout(() => {
        unsubscribe();
        resolve(null);
      }, 2000); // Max 2 seconds wait
      
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        clearTimeout(timeout);
        unsubscribe();
        
        if (!user) {
          resolve(null);
          return;
        }

        try {
          const docSnap = await getDoc(doc(db, "users", user.uid));
          if (docSnap.exists()) {
            resolve(docSnap.data() as UserData);
          } else {
            resolve(null);
          }
        } catch (error) {
          resolve(null);
        }
      });
    });
  },
};

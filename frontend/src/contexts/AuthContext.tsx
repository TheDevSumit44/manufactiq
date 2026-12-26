import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

export interface UserData {
  uid: string;
  email: string;
  name: string;
  role: "operator" | "engineer" | "admin";
  avatar?: string;
  registered: boolean; // Track if user completed registration
  registeredAt?: Date;
}

interface AuthContextType {
  currentUser: FirebaseUser | null;
  userProfile: UserData | null;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, selectedRole: "operator" | "engineer" | "admin") => Promise<void>;
  loginWithGoogle: (selectedRole?: "operator" | "engineer" | "admin") => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

// Email whitelists
const ADMIN_EMAILS = ["shirotprusty4444@gmail.com"];
const ENGINEER_EMAILS = ["cliffordofficial06@gmail.com"];
const DEFAULT_ROLE = "operator";

function getUserRole(email: string): "operator" | "engineer" | "admin" {
  if (ADMIN_EMAILS.includes(email)) return "admin";
  if (ENGINEER_EMAILS.includes(email)) return "engineer";
  return DEFAULT_ROLE;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserData | null>(null);
  const [error, setError] = useState<string | null>(null);



  // Register with email/password
  async function register(email: string, password: string, name: string, selectedRole: "operator" | "engineer" | "admin") {
    setError(null);
    try {
      // Validate role against email whitelist BEFORE creating user
      const allowedEmails: { [key: string]: string[] } = {
        engineer: ["cliffordofficial06@gmail.com"],
        admin: ["shirotprusty4444@gmail.com"],
        operator: [], // All emails can be operator
      };
      
      const normalizedEmail = email.toLowerCase().trim();
      const isAllowedForRole = allowedEmails[selectedRole].length === 0 || 
                               allowedEmails[selectedRole].includes(normalizedEmail);
      
      if (!isAllowedForRole) {
        throw new Error(`Email "${normalizedEmail}" is not authorized for the ${selectedRole} role. Only Operator role is available for this email.`);
      }
      
      // Create user in Firebase Auth
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      
      // Use the selected role (after validation)
      const userData: UserData = {
        uid: cred.user.uid,
        email: email,
        name: name,
        role: selectedRole,
        avatar: undefined,
        registered: true,
        registeredAt: new Date(),
      };
      
      const ref = doc(db, 'users', cred.user.uid);
      await setDoc(ref, {
        ...userData,
        createdAt: serverTimestamp(),
        registeredAt: serverTimestamp(),
      });
      
      // onAuthStateChanged listener will handle setting userProfile
    } catch (e: any) {
      setError(e.message);
      throw e;
    }
  }

  // Login with email/password
  async function login(email: string, password: string) {
    setError(null);
    try {
      // First verify user is registered (via email/password only)
      const tempCred = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if user has registered profile
      const ref = doc(db, 'users', tempCred.user.uid);
      const snap = await getDoc(ref);
      
      if (!snap.exists() || !snap.data()?.registered) {
        // User not registered - sign them out
        await signOut(auth);
        setError("User not registered. Please sign up first.");
        throw new Error("User not registered");
      }
      console.log('✅ User login successful:', email);
      // onAuthStateChanged will handle setting userProfile
    } catch (e: any) {
      setError(e.message);
      throw e;
    }
  }

  // Login with Google - handles both new signup and login
  async function loginWithGoogle(selectedRole?: "operator" | "engineer" | "admin") {
    setError(null);
    try {
      const googleProvider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const email = user.email?.toLowerCase() || '';
      
      // ENFORCE ROLE VALIDATION BEFORE ANYTHING ELSE
      const allowedEmails: { [key: string]: string[] } = {
        engineer: ["cliffordofficial06@gmail.com"],
        admin: ["shirotprusty4444@gmail.com"],
        operator: [], // All emails can be operator
      };
      
      // If Admin or Engineer role selected, MUST have whitelisted email
      if (selectedRole && selectedRole !== "operator") {
        const isWhitelisted = allowedEmails[selectedRole].includes(email);
        
        if (!isWhitelisted) {
          // REJECT - Sign out AFTER throwing error
          const errorMsg = `Email "${email}" cannot use ${selectedRole} role. Only whitelisted emails can access ${selectedRole}. Please use Operator role instead.`;
          setError(errorMsg);
          
          // Sign out async (don't await, let it happen in background)
          signOut(auth).catch(() => {});
          
          throw new Error(errorMsg);
        }
      }
      
      // Check if user is already registered
      const ref = doc(db, 'users', user.uid);
      const snap = await getDoc(ref);
      
      if (!snap.exists()) {
        // Role is validated - safe to create user
        const roleToUse = selectedRole || "operator";
        
        const userData: UserData = {
          uid: user.uid,
          email: email,
          name: user.displayName || 'User',
          role: roleToUse,
          avatar: user.photoURL || undefined,
          registered: true,
          registeredAt: new Date(),
        };
        
        await setDoc(ref, {
          ...userData,
          createdAt: serverTimestamp(),
          registeredAt: serverTimestamp(),
        });
      } else {
        // Existing user - just verify they're registered
        const existingData = snap.data() as UserData;
        if (!existingData.registered) {
          await setDoc(ref, { registered: true, registeredAt: serverTimestamp() }, { merge: true });
        }
      }
      
      // onAuthStateChanged will handle setting userProfile
    } catch (e: any) {
      // If user cancelled the popup, don't set error
      if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') {
        return;
      }
      setError(e.message);
      throw e;
    }
  }

  // Logout
  async function logout() {
    try {
      await signOut(auth);
      setUserProfile(null);
    } catch (e: any) {
      setError(e.message);
      throw e;
    }
  }

  function clearError() {
    setError(null);
  }

  // Setup auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setCurrentUser(null);
        setUserProfile(null);
        return;
      }

      const email = user.email || '';
      const role = getUserRole(email);

      // First, set the basic profile immediately (don't wait for Firestore)
      const tempUserData: UserData = {
        uid: user.uid,
        email: email,
        name: user.displayName || 'User',
        role: role,
        avatar: user.photoURL || undefined,
        registered: true, // Assume registered (will verify async)
        registeredAt: new Date(),
      };
      
      setUserProfile(tempUserData);
      setCurrentUser(user);
      
      // Now verify registration in the background asynchronously
      const ref = doc(db, 'users', user.uid);
      
      // Retry with exponential backoff
      let attempts = 0;
      const maxRetries = 3;
      
      async function verifyRegistration() {
        for (attempts = 0; attempts < maxRetries; attempts++) {
          try {
            const snap = await getDoc(ref);
            
            if (!snap.exists()) {
              // User not registered
              await signOut(auth);
              setCurrentUser(null);
              setUserProfile(null);
              setError('Please register first before logging in. Click "Sign up" to create your account.');
              return;
            }
            
            const existingData = snap.data() as UserData;
            
            if (!existingData.registered) {
              // Registration incomplete
              await signOut(auth);
              setCurrentUser(null);
              setUserProfile(null);
              setError('Please complete your registration before logging in.');
              return;
            }
            
            // User is registered - update with actual data from Firestore
            if (user) {
              const userData: UserData = {
                uid: user.uid,
                email: user.email || '',
                name: user.displayName || existingData.name,
                role: existingData.role,
                avatar: user.photoURL || existingData.avatar,
                registered: true,
                registeredAt: existingData.registeredAt,
              };
              
              setUserProfile(userData);
              setError(null);
              
              // Update avatar in Firestore if changed
              if (user.photoURL && user.photoURL !== existingData.avatar) {
                setDoc(ref, { avatar: user.photoURL }, { merge: true }).catch(() => {});
              }
            }
            return;
          } catch (e: any) {
            const isNetworkError = 
              e.code === 'NETWORK_ERROR' || 
              e.message?.includes('offline') || 
              e.message?.includes('network') ||
              e.message?.includes('NETWORK') ||
              e.message?.includes('timed out') ||
              e.code?.includes('failed-precondition');
            
            if (isNetworkError && attempts < maxRetries - 1) {
              const delay = Math.pow(2, attempts) * 500;
              await new Promise(resolve => setTimeout(resolve, delay));
            } else if (attempts === maxRetries - 1) {
              if (isNetworkError) {
                console.warn('⚠️ Could not verify registration (network error), but user is authenticated');
                setError('Connected to Firebase offline. Registration verification postponed.');
              } else {
                console.error('❌ Could not verify registration:', e);
                setError('Could not verify registration. Please refresh the page.');
              }
              return;
            }
          }
        }
      }
      
      // Run verification without blocking the redirect
      verifyRegistration();
    });

    return () => unsubscribe();
  }, []);

  const value = {
    currentUser,
    userProfile,
    error,
    login,
    register,
    loginWithGoogle,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

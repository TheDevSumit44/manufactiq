import { db } from "@/firebase/config";
import {
  collection,
  addDoc,
  getDoc,
  getDocs,
  doc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  updateDoc,
  deleteDoc,
  arrayUnion,
  QueryConstraint,
} from "firebase/firestore";

export const firestoreService = {
  // ====== DOCUMENTS ======
  
  async uploadDocument(userId: string, documentData: any) {
    const docRef = await addDoc(collection(db, "documents"), {
      ...documentData,
      created_by: userId,
      created_at: Timestamp.now(),
      updated_at: Timestamp.now(),
    });
    return docRef.id;
  },

  async getDocuments(filters?: { machine_code?: string; limit?: number }) {
    const constraints: QueryConstraint[] = [orderBy("created_at", "desc")];
    
    if (filters?.machine_code) {
      constraints.push(where("machine_code", "==", filters.machine_code));
    }
    
    if (filters?.limit) {
      constraints.push(limit(filters.limit));
    }
    
    const q = query(collection(db, "documents"), ...constraints);
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async getDocument(docId: string) {
    const docRef = doc(db, "documents", docId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async updateDocument(docId: string, updates: any) {
    const docRef = doc(db, "documents", docId);
    await updateDoc(docRef, {
      ...updates,
      updated_at: Timestamp.now(),
    });
  },

  async deleteDocument(docId: string) {
    await deleteDoc(doc(db, "documents", docId));
  },

  // ====== CHAT SESSIONS ======
  
  async createChatSession(userId: string, machineId: string, name: string) {
    const sessionRef = await addDoc(collection(db, "chat_sessions"), {
      user_id: userId,
      machine_id: machineId,
      name,
      created_at: Timestamp.now(),
      updated_at: Timestamp.now(),
    });
    return sessionRef.id;
  },

  async getChatSessions(userId: string) {
    const q = query(
      collection(db, "chat_sessions"),
      where("user_id", "==", userId),
      orderBy("updated_at", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async addChatMessage(
    sessionId: string,
    role: "user" | "assistant",
    content: string,
    sources?: any[]
  ) {
    const messageRef = await addDoc(
      collection(db, "chat_sessions", sessionId, "messages"),
      {
        role,
        content,
        timestamp: Timestamp.now(),
        sources: sources || [],
      }
    );
    return messageRef.id;
  },

  async getChatMessages(sessionId: string) {
    const q = query(collection(db, "chat_sessions", sessionId, "messages"), orderBy("timestamp"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  // ====== FEEDBACK ======
  
  async createFeedback(userId: string, feedbackData: any) {
    const fbRef = await addDoc(collection(db, "feedback"), {
      ...feedbackData,
      user_id: userId,
      created_at: Timestamp.now(),
      updated_at: Timestamp.now(),
    });
    return fbRef.id;
  },

  async getFeedback(limit_?: number) {
    const constraints: QueryConstraint[] = [orderBy("created_at", "desc")];
    if (limit_) {
      constraints.push(limit(limit_));
    }
    
    const q = query(collection(db, "feedback"), ...constraints);
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async updateFeedback(feedbackId: string, updates: any) {
    const fbRef = doc(db, "feedback", feedbackId);
    await updateDoc(fbRef, {
      ...updates,
      updated_at: Timestamp.now(),
    });
  },

  // ====== KNOWLEDGE GAPS ======
  
  async createKnowledgeGap(userId: string, gapData: any) {
    const gapRef = await addDoc(collection(db, "knowledge_gaps"), {
      ...gapData,
      created_by: userId,
      created_at: Timestamp.now(),
      updated_at: Timestamp.now(),
      detected_at: Timestamp.now(),
    });
    return gapRef.id;
  },

  async getKnowledgeGaps(filters?: { machine_code?: string; status?: string }) {
    const constraints: QueryConstraint[] = [orderBy("created_at", "desc")];
    
    if (filters?.machine_code) {
      constraints.push(where("machine_code", "==", filters.machine_code));
    }
    if (filters?.status) {
      constraints.push(where("status", "==", filters.status));
    }
    
    const q = query(collection(db, "knowledge_gaps"), ...constraints);
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async updateKnowledgeGap(gapId: string, updates: any) {
    const gapRef = doc(db, "knowledge_gaps", gapId);
    await updateDoc(gapRef, {
      ...updates,
      updated_at: Timestamp.now(),
    });
  },

  // ====== ESCALATIONS ======
  
  async createEscalation(userId: string, escData: any) {
    const escRef = await addDoc(collection(db, "escalations"), {
      ...escData,
      created_by: userId,
      created_at: Timestamp.now(),
      internal_notes: [],
    });
    return escRef.id;
  },

  async getEscalations(filters?: { assigned_to?: string; status?: string }) {
    const constraints: QueryConstraint[] = [orderBy("created_at", "desc")];
    
    if (filters?.assigned_to) {
      constraints.push(where("assigned_to", "==", filters.assigned_to));
    }
    if (filters?.status) {
      constraints.push(where("status", "==", filters.status));
    }
    
    const q = query(collection(db, "escalations"), ...constraints);
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async addEscalationNote(escId: string, author: string, text: string) {
    const escRef = doc(db, "escalations", escId);
    await updateDoc(escRef, {
      internal_notes: arrayUnion({
        author,
        text,
        timestamp: Timestamp.now(),
      }),
    });
  },

  async updateEscalation(escId: string, updates: any) {
    const escRef = doc(db, "escalations", escId);
    await updateDoc(escRef, updates);
  },

  // ====== ACTIVITY LOGGING ======
  
  async logActivity(userId: string, action: string, details: any, machineCode?: string) {
    await addDoc(collection(db, "activity_logs"), {
      user_id: userId,
      action,
      details,
      machine_code: machineCode,
      timestamp: Timestamp.now(),
    });
  },

  // ====== KNOWLEDGE ENTRIES ======
  
  async createKnowledgeEntry(entryData: any) {
    const entryRef = await addDoc(collection(db, "knowledge_entries"), {
      ...entryData,
      created_at: Timestamp.now(),
      updated_at: Timestamp.now(),
    });
    return entryRef.id;
  },

  async getKnowledgeEntriesByDocument(docId: string) {
    const q = query(collection(db, "knowledge_entries"), where("document_id", "==", docId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },
};

import { db } from '../firebase/config';
import {
  collection,
  addDoc,
  doc,
  setDoc,
  serverTimestamp,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  updateDoc,
} from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';

// Check if Firestore is configured
const isConfigured = db !== null;

/**
 * Save a chat query and answer to Firestore
 */
export async function saveChat(
  operatorUid: string,
  documentId: string,
  machineType: string,
  machineName: string,
  query: string,
  answer: string,
  sources: any[],
  responseTimeMs: number
): Promise<string> {
  const chatId = uuidv4();
  
  if (!isConfigured) {
    return chatId;
  }

  try {
    await setDoc(doc(db, 'chats', chatId), {
      chat_id: chatId,
      operator_uid: operatorUid,
      document_id: documentId,
      machine_type: machineType,
      machine_name: machineName,
      query: query,
      answer: answer,
      sources: sources,
      response_time_ms: responseTimeMs,
      created_at: serverTimestamp(),
      helpful: null,
      escalated: false,
    });
    return chatId;
  } catch (e) {
    throw e;
  }
}

/**
 * Submit feedback on a chat response
 */
export async function submitFeedback(
  chatId: string,
  operatorUid: string,
  documentId: string,
  machineType: string,
  machineName: string,
  rating: 'helpful' | 'unhelpful' | 'escalated'
): Promise<void> {
  try {
    // Send to backend to handle Firestore + analytics
    const response = await fetch('http://localhost:8000/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        operator_uid: operatorUid,
        document_id: documentId,
        machine_type: machineType,
        machine_name: machineName,
        rating: rating,
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to submit feedback: ${response.statusText}`);
    }
  } catch (e) {
    throw e;
  }
}

/**
 * Get analytics data for dashboard
 */
export async function getAnalyticsSummary(
  daysBack: number = 7
): Promise<{
  totalQueries: number;
  totalHelpful: number;
  totalEscalated: number;
  avgResponseTimeMs: number;
  helpfulRate: number;
  dailyData: any[];
}> {
  if (!isConfigured) {
    return {
      totalQueries: 0,
      totalHelpful: 0,
      totalEscalated: 0,
      avgResponseTimeMs: 0,
      helpfulRate: 0,
      dailyData: [],
    };
  }

  try {
    const dailyData: any[] = [];
    let totalQueries = 0;
    let totalHelpful = 0;
    let totalEscalated = 0;
    let totalResponseTime = 0;

    // Fetch analytics for each day
    for (let i = 0; i < daysBack; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');

      const docSnap = await getDocs(
        query(collection(db, 'analytics'), where('date', '==', dateStr), limit(1))
      );

      if (docSnap.docs.length > 0) {
        const data = docSnap.docs[0].data();
        
        dailyData.push({
          date: dateStr,
          queries: data.query_count || 0,
          helpful: data.helpful_count || 0,
          escalated: data.escalated_count || 0,
          avgResponseTime: data.avg_response_time_ms || 0,
        });

        totalQueries += data.query_count || 0;
        totalHelpful += data.helpful_count || 0;
        totalEscalated += data.escalated_count || 0;
        totalResponseTime += data.total_response_time_ms || 0;
      }
    }

    const avgResponseTime = totalQueries > 0 ? totalResponseTime / totalQueries : 0;
    const helpfulRate = totalQueries > 0 ? (totalHelpful / totalQueries) * 100 : 0;

    return {
      totalQueries,
      totalHelpful,
      totalEscalated,
      avgResponseTimeMs: avgResponseTime,
      helpfulRate: helpfulRate,
      dailyData: dailyData.reverse(),
    };
  } catch (e) {
    return {
      totalQueries: 0,
      totalHelpful: 0,
      totalEscalated: 0,
      avgResponseTimeMs: 0,
      helpfulRate: 0,
      dailyData: [],
    };
  }
}

/**
 * Subscribe to real-time analytics updates for dashboard
 */
export function subscribeToAnalytics(
  callback: (data: any) => void,
  daysBack: number = 7
): () => void {
  if (!isConfigured) {
    return () => {};
  }

  try {
    const unsubscribers: (() => void)[] = [];

    // Subscribe to each day's analytics
    for (let i = 0; i < daysBack; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');

      const unsubscribe = onSnapshot(
        query(collection(db, 'analytics'), where('date', '==', dateStr), limit(1)),
        (snapshot) => {
          const allData: any[] = [];
          snapshot.docs.forEach((doc) => {
            allData.push(doc.data());
          });

          callback({
            date: dateStr,
            data: allData[0] || null,
          });
        },
        (error) => console.error('Error in analytics listener:', error)
      );

      unsubscribers.push(unsubscribe);
    }

    // Return function to unsubscribe from all listeners
    return () => {
      unsubscribers.forEach((unsub) => unsub());
    };
  } catch (e) {
    console.error('❌ Error subscribing to analytics:', e);
    return () => {};
  }
}

/**
 * Get recent activity for dashboard
 */
export async function getRecentActivity(limitCount: number = 10): Promise<any[]> {
  if (!isConfigured) {
    return [];
  }

  try {
    const snapshot = await getDocs(
      query(
        collection(db, 'chats'),
        orderBy('created_at', 'desc'),
        limit(limitCount)
      )
    );

    const activities: any[] = [];
    snapshot.docs.forEach((doc) => {
      const data = doc.data() as any;
      const createdAt = data.created_at;
      let timestamp: Date = new Date();
      
      // Handle Firestore Timestamp
      if (createdAt && typeof createdAt.toDate === 'function') {
        timestamp = createdAt.toDate();
      } else if (createdAt instanceof Date) {
        timestamp = createdAt;
      }
      
      activities.push({
        id: doc.id,
        type: 'question',
        machine: data.machine_name || data.machine_type,
        query: data.query,
        helpful: data.helpful,
        escalated: data.escalated,
        timestamp: timestamp,
      });
    });

    return activities;
  } catch (e) {
    console.error('❌ Error fetching recent activity:', e);
    return [];
  }
}

/**
 * Subscribe to real-time recent activity
 */
export function subscribeToRecentActivity(
  callback: (activities: any[]) => void,
  limitCount: number = 10
): () => void {
  if (!isConfigured) {
    return () => {};
  }

  try {
    return onSnapshot(
      query(collection(db, 'chats'), orderBy('created_at', 'desc'), limit(limitCount)),
      (snapshot) => {
        const activities: any[] = [];
        snapshot.docs.forEach((doc) => {
          const data = doc.data();
          
          activities.push({
            id: doc.id,
            type: 'question',
            machine: data.machine_name || data.machine_type,
            query: data.query,
            helpful: data.helpful,
            escalated: data.escalated,
            timestamp: new Date(),
          });
        });
        callback(activities);
      },
      (error) => console.error('Error in recent activity listener:', error)
    );
  } catch (e) {
    console.error('❌ Error subscribing to recent activity:', e);
    return () => {};
  }
}

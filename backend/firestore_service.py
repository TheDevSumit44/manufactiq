"""
Firestore service for real-time data persistence.
Handles all Firestore operations for documents, chats, feedback, and analytics.
"""

import firebase_admin
from firebase_admin import credentials, firestore
from datetime import datetime, timedelta
from typing import Dict, List, Optional
import os
import json

# Initialize Firebase (use environment or service account file)
db = None
FIRESTORE_ENABLED = False

try:
    if not firebase_admin.get_app():
        # Try to load from environment variable first (for deployment)
        cred_json = os.getenv('FIREBASE_SERVICE_ACCOUNT_JSON')
        if cred_json:
            cred_dict = json.loads(cred_json)
            cred = credentials.Certificate(cred_dict)
            firebase_admin.initialize_app(cred)
            db = firestore.client()
            FIRESTORE_ENABLED = True
            print("✅ Firestore initialized from environment")
        elif os.path.exists('firebase-key.json'):
            # Fall back to file (for development)
            cred = credentials.Certificate('firebase-key.json')
            firebase_admin.initialize_app(cred)
            db = firestore.client()
            FIRESTORE_ENABLED = True
            print("✅ Firestore initialized from file")
        else:
            print("⚠️  Firestore not configured - set FIREBASE_SERVICE_ACCOUNT_JSON or firebase-key.json")
except Exception as e:
    print(f"⚠️  Firestore initialization error: {e}")
    try:
        if firebase_admin.get_app():
            db = firestore.client()
            FIRESTORE_ENABLED = True
    except:
        pass

class FirestoreService:
    """Firestore operations for ManufactIQ"""
    
    # ====== DOCUMENTS ======
    
    @staticmethod
    def save_document_upload(
        document_id: str,
        filename: str,
        machine_type: str,
        machine_name: str,
        machine_info: Optional[str],
        category: str,
        description: Optional[str],
        created_by: str,
    ) -> bool:
        """Save document upload event to Firestore"""
        if not FIRESTORE_ENABLED or not db:
            print("⚠️  Firestore not configured, skipping document save")
            return True
            
        try:
            doc_ref = db.collection('documents').document(document_id)
            doc_ref.set({
                'document_id': document_id,
                'filename': filename,
                'machine_type': machine_type,
                'machine_name': machine_name,
                'machine_info': machine_info,
                'category': category,
                'description': description,
                'created_by': created_by,
                'status': 'processing',
                'is_indexed': False,
                'num_chunks': 0,
                'created_at': firestore.SERVER_TIMESTAMP,
                'updated_at': firestore.SERVER_TIMESTAMP,
            })
            print(f"✅ Saved document {document_id} to Firestore")
            return True
        except Exception as e:
            print(f"❌ Error saving document to Firestore: {e}")
            return False
    
    @staticmethod
    def update_document_status(
        document_id: str,
        status: str,
        is_indexed: bool = False,
        num_chunks: int = 0,
    ) -> bool:
        """Update document processing status"""
        if not FIRESTORE_ENABLED or not db:
            return True
            
        try:
            db.collection('documents').document(document_id).update({
                'status': status,
                'is_indexed': is_indexed,
                'num_chunks': num_chunks,
                'updated_at': firestore.SERVER_TIMESTAMP,
            })
            print(f"✅ Updated document {document_id} status: {status}")
            return True
        except Exception as e:
            print(f"❌ Error updating document status: {e}")
            return False
    
    # ====== CHATS ======
    
    @staticmethod
    def save_chat(
        chat_id: str,
        operator_uid: str,
        document_id: str,
        machine_type: str,
        machine_name: str,
        query: str,
        answer: str,
        sources: List[Dict],
        response_time_ms: float,
    ) -> bool:
        """Save chat query and answer to Firestore"""
        if not FIRESTORE_ENABLED or not db:
            return True
            
        try:
            chat_ref = db.collection('chats').document(chat_id)
            chat_ref.set({
                'chat_id': chat_id,
                'operator_uid': operator_uid,
                'document_id': document_id,
                'machine_type': machine_type,
                'machine_name': machine_name,
                'query': query,
                'answer': answer,
                'sources': sources,
                'response_time_ms': response_time_ms,
                'created_at': firestore.SERVER_TIMESTAMP,
                'helpful': None,  # Will be set by feedback
                'escalated': False,
            })
            print(f"✅ Saved chat {chat_id} to Firestore")
            return True
        except Exception as e:
            print(f"❌ Error saving chat to Firestore: {e}")
            return False
    
    # ====== FEEDBACK ======
    
    @staticmethod
    def save_feedback(
        chat_id: str,
        operator_uid: str,
        document_id: str,
        machine_type: str,
        machine_name: str,
        rating: str,  # 'helpful', 'unhelpful', 'escalated'
    ) -> bool:
        """Save feedback to Firestore and update analytics"""
        if not FIRESTORE_ENABLED or not db:
            return True
            
        try:
            feedback_id = f"{chat_id}_{rating}_{datetime.now().timestamp()}"
            
            # Save feedback
            db.collection('feedback').document(feedback_id).set({
                'feedback_id': feedback_id,
                'chat_id': chat_id,
                'operator_uid': operator_uid,
                'document_id': document_id,
                'machine_type': machine_type,
                'machine_name': machine_name,
                'rating': rating,
                'created_at': firestore.SERVER_TIMESTAMP,
            })
            
            # Update chat with feedback
            db.collection('chats').document(chat_id).update({
                'helpful': rating in ['helpful'],
                'escalated': rating == 'escalated',
            })
            
            # Increment analytics counters
            FirestoreService._update_analytics(
                machine_type, machine_name, rating, response_time=0
            )
            
            print(f"✅ Saved feedback {feedback_id} to Firestore")
            return True
        except Exception as e:
            print(f"❌ Error saving feedback to Firestore: {e}")
            return False
    
    # ====== ANALYTICS ======
    
    @staticmethod
    def _update_analytics(
        machine_type: str,
        machine_name: str,
        feedback_type: str,
        response_time: float = 0,
    ) -> bool:
        """Update daily analytics"""
        if not FIRESTORE_ENABLED or not db:
            return True
            
        try:
            today = datetime.now().strftime('%Y%m%d')
            analytics_ref = db.collection('analytics').document(f'daily_{today}')
            
            # Initialize if not exists
            analytics_ref.set({
                'date': today,
                'query_count': 0,
                'helpful_count': 0,
                'unhelpful_count': 0,
                'escalated_count': 0,
                'total_response_time_ms': 0,
                'avg_response_time_ms': 0,
                'by_machine': {},
            }, merge=True)
            
            # Update counters
            update_data = {}
            
            if feedback_type == 'helpful':
                update_data['helpful_count'] = firestore.Increment(1)
            elif feedback_type == 'unhelpful':
                update_data['unhelpful_count'] = firestore.Increment(1)
            elif feedback_type == 'escalated':
                update_data['escalated_count'] = firestore.Increment(1)
            elif feedback_type == 'query':
                update_data['query_count'] = firestore.Increment(1)
            
            if response_time > 0:
                update_data['total_response_time_ms'] = firestore.Increment(response_time)
            
            if update_data:
                analytics_ref.update(update_data)
            
            print(f"✅ Updated analytics for {today}")
            return True
        except Exception as e:
            print(f"❌ Error updating analytics: {e}")
            return False
    
    @staticmethod
    def record_query(
        machine_type: str,
        machine_name: str,
    ) -> bool:
        """Record a query for analytics"""
        return FirestoreService._update_analytics(
            machine_type, machine_name, 'query'
        )
    
    @staticmethod
    def get_analytics_summary(days: int = 7) -> Dict:
        """Get analytics summary for dashboard"""
        if not FIRESTORE_ENABLED or not db:
            return {
                'total_queries': 0,
                'total_helpful': 0,
                'total_escalated': 0,
                'avg_response_time_ms': 0,
                'helpful_rate': 0,
            }
            
        try:
            docs = []
            today = datetime.now()
            
            for i in range(days):
                date = (today - timedelta(days=i)).strftime('%Y%m%d')
                doc = db.collection('analytics').document(f'daily_{date}').get()
                if doc.exists:
                    docs.append(doc.to_dict())
            
            # Aggregate
            total_queries = sum(d.get('query_count', 0) for d in docs)
            total_helpful = sum(d.get('helpful_count', 0) for d in docs)
            total_escalated = sum(d.get('escalated_count', 0) for d in docs)
            total_response_time = sum(d.get('total_response_time_ms', 0) for d in docs)
            
            avg_response_time = (
                total_response_time / total_queries
                if total_queries > 0
                else 0
            )
            
            return {
                'total_queries': total_queries,
                'total_helpful': total_helpful,
                'total_escalated': total_escalated,
                'avg_response_time_ms': avg_response_time,
                'helpful_rate': (
                    (total_helpful / total_queries * 100)
                    if total_queries > 0
                    else 0
                ),
            }
        except Exception as e:
            print(f"❌ Error getting analytics: {e}")
            return {}

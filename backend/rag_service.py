"""
RAG (Retrieval-Augmented Generation) Service for ManufactIQ
Handles document embedding, retrieval, and LLM-based answer generation
Uses Groq API for fast LLM inference - LIGHTWEIGHT VERSION (no heavy reranker)
"""

import os
import json
import pickle
from typing import List, Tuple
from pathlib import Path
from datetime import datetime
import io

import numpy as np
from rank_bm25 import BM25Okapi
import faiss
from groq import Groq
from PIL import Image

from sqlalchemy.orm import Session
from models import Document
from pypdf import PdfReader

# LAZY LOAD: Don't import heavy models at startup
embedding_model = None
groq_client = None
ocr_engine = None

def get_embedding_model():
    """Lazy load lightweight embedding model (all-MiniLM-L6-v2: 80MB)"""
    global embedding_model
    if embedding_model is None:
        from sentence_transformers import SentenceTransformer
        embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
        print("✅ Embedding model loaded (all-MiniLM-L6-v2 - 80MB)")
    return embedding_model

def get_groq_client():
    """Lazy load Groq client"""
    global groq_client
    if groq_client is None:
        groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))
        print("✅ Groq client initialized")
    return groq_client

# Get model names from env with fallbacks
def get_primary_model():
    return os.getenv("PRIMARY_MODEL", "mixtral-8x7b-32768")

def get_secondary_model():
    return os.getenv("SECONDARY_MODEL", "llama2-70b-4096")

def get_tertiary_model():
    return os.getenv("TERTIARY_MODEL", "gemma-7b-it")

def get_ocr_engine():
    """Lazy load OCR engine (PaddleOCR)"""
    global ocr_engine
    if ocr_engine is None:
        try:
            from paddleocr import PaddleOCR
            ocr_engine = PaddleOCR(use_angle_cls=True, lang='en')
            print("✅ PaddleOCR engine loaded")
        except ImportError:
            print("⚠️ PaddleOCR not installed, install with: pip install paddleocr")
            ocr_engine = False
    return ocr_engine if ocr_engine is not False else None

# FAISS indices storage
FAISS_DIR = Path("./faiss_indices")
FAISS_DIR.mkdir(exist_ok=True)

METADATA_DIR = Path("./metadata")
METADATA_DIR.mkdir(exist_ok=True)


class RAGService:
    """Main RAG service: PDF processing, embedding, retrieval, and answer generation"""
    
    @staticmethod
    def chunk_text(text: str, chunk_size: int = 500, overlap: int = 100) -> List[str]:
        """Split text into overlapping chunks"""
        words = text.split()
        chunks = []
        
        for i in range(0, len(words), chunk_size - overlap):
            chunk = " ".join(words[i:i + chunk_size])
            if chunk.strip():
                chunks.append(chunk)
        
        return chunks
    
    @staticmethod
    async def extract_images_with_ocr(pdf_path: str) -> str:
        """Extract images from PDF and perform OCR using PaddleOCR"""
        image_text = ""
        ocr = get_ocr_engine()
        
        if ocr is None:
            print("  ⏭️ OCR engine not available, skipping image OCR")
            return image_text
        
        try:
            # Try PyMuFDF for image extraction
            try:
                import fitz
                doc = fitz.open(pdf_path)
                image_count = 0
                
                for page_num, page in enumerate(doc):
                    image_list = page.get_images()
                    
                    for img_index, img in enumerate(image_list):
                        try:
                            xref = img[0]
                            pix = fitz.Pixmap(doc, xref)
                            img_data = pix.tobytes("ppm")
                            img_pil = Image.open(io.BytesIO(img_data))
                            
                            # Use PaddleOCR
                            result = ocr.ocr(np.array(img_pil), cls=True)
                            ocr_text = "\n".join([line[0][1] for line in result if result])
                            
                            if ocr_text.strip():
                                image_text += f"\n[Image on Page {page_num + 1}]\n{ocr_text}\n"
                                image_count += 1
                        except Exception as e:
                            print(f"    ⚠️ Could not OCR image on page {page_num + 1}: {str(e)[:60]}")
                            continue
                
                if image_count > 0:
                    print(f"  ✅ Successfully OCR'd {image_count} images")
                doc.close()
            except ImportError:
                # Fallback to pypdf
                print("  📸 Using pypdf image extraction with OCR...")
                reader = PdfReader(pdf_path)
                image_count = 0
                
                for page_num, page in enumerate(reader.pages):
                    if "/XObject" in page["/Resources"]:
                        for obj in page["/Resources"]["/XObject"].get_object():
                            try:
                                if page["/Resources"]["/XObject"][obj]["/Subtype"] == "/Image":
                                    obj_data = page["/Resources"]["/XObject"][obj].get_object()
                                    img_data = obj_data._data
                                    img = Image.open(io.BytesIO(img_data))
                                    
                                    # Use PaddleOCR
                                    result = ocr.ocr(np.array(img), cls=True)
                                    ocr_text = "\n".join([line[0][1] for line in result if result])
                                    
                                    if ocr_text.strip():
                                        image_text += f"\n[Image on Page {page_num + 1}]\n{ocr_text}\n"
                                        image_count += 1
                            except Exception as e:
                                print(f"    ⚠️ Could not process image on page {page_num + 1}: {str(e)[:60]}")
                                continue
                
                if image_count > 0:
                    print(f"  ✅ Successfully OCR'd {image_count} images")
        except Exception as e:
            print(f"  ⚠️ Image extraction skipped: {str(e)[:80]}")
        
        return image_text
    
    @staticmethod
    async def extract_pdf(pdf_path: str) -> str:
        """Extract all content from PDF: text, images (OCR with PaddleOCR), tables"""
        try:
            full_text = ""
            
            # Step 1: Extract text
            print("  📄 Extracting text...")
            reader = PdfReader(pdf_path)
            
            for page_num, page in enumerate(reader.pages):
                text = page.extract_text()
                full_text += f"\n--- Page {page_num + 1} ---\n{text}"
            
            # Step 2: Extract images with OCR (always attempt)
            print("  🖼️ Extracting images and performing OCR...")
            image_text = await RAGService.extract_images_with_ocr(pdf_path)
            if image_text:
                full_text += f"\n\n=== EXTRACTED FROM IMAGES ===\n{image_text}"
            
            # Step 3: Table detection
            print("  📊 Detecting tables...")
            if "┌" in full_text or "├" in full_text or "|" in full_text or "+" in full_text:
                table_indicator = "\n\n[NOTE: Tables detected in document - included in text above]\n"
                full_text += table_indicator
            
            return full_text
            
        except Exception as e:
            print(f"Error extracting PDF: {e}")
            raise
    
    @staticmethod
    async def process_document(
        document_id: str,
        pdf_path: str,
        machine_code: str,
        db: Session
    ):
        """Process document: extract text + images + OCR, chunk, embed, index with FAISS + BM25"""
        print(f"📄 Processing document: {document_id}")
        
        try:
            # Step 0: Clear old indices if re-indexing
            print("  0️⃣ Clearing old indices (if any)...")
            index_path = FAISS_DIR / f"{document_id}.faiss"
            bm25_path = FAISS_DIR / f"{document_id}_bm25.pkl"
            metadata_path = METADATA_DIR / f"{document_id}.json"
            
            if index_path.exists():
                index_path.unlink()
                print(f"     Cleared old FAISS index")
            if bm25_path.exists():
                bm25_path.unlink()
                print(f"     Cleared old BM25 index")
            if metadata_path.exists():
                metadata_path.unlink()
                print(f"     Cleared old metadata")
            
            # Step 1: Extract all PDF content
            print("  1️⃣ Extracting content (text, images, OCR)...")
            full_text = await RAGService.extract_pdf(pdf_path)
            
            # Step 2: Chunk text
            print("  2️⃣ Chunking text...")
            chunks = RAGService.chunk_text(full_text, chunk_size=500, overlap=100)
            print(f"     Created {len(chunks)} chunks")
            
            # Step 3: Generate embeddings
            print("  3️⃣ Generating embeddings...")
            embeddings = get_embedding_model().encode(chunks, show_progress_bar=True)
            embeddings = np.array(embeddings).astype('float32')
            
            # Step 4: Create FAISS index
            print("  4️⃣ Creating FAISS index...")
            dimension = embeddings.shape[1]
            index = faiss.IndexFlatL2(dimension)
            index.add(embeddings)
            
            # Step 5: Save FAISS index
            index_path = FAISS_DIR / f"{document_id}.faiss"
            faiss.write_index(index, str(index_path))
            print(f"     Index saved to {index_path}")
            
            # Step 6: Save metadata
            metadata = {
                "document_id": document_id,
                "machine_code": machine_code,
                "chunks": chunks,
                "num_chunks": len(chunks),
                "embedding_dim": dimension,
                "created_at": datetime.utcnow().isoformat(),
                "pdf_path": pdf_path
            }
            
            metadata_path = METADATA_DIR / f"{document_id}.json"
            with open(metadata_path, "w") as f:
                json.dump(metadata, f, indent=2)
            print(f"     Metadata saved to {metadata_path}")
            
            # Step 7: Create BM25 index
            print("  5️⃣ Creating BM25 index...")
            tokenized_chunks = [chunk.split() for chunk in chunks]
            bm25 = BM25Okapi(tokenized_chunks)
            
            bm25_path = FAISS_DIR / f"{document_id}_bm25.pkl"
            with open(bm25_path, "wb") as f:
                pickle.dump(bm25, f)
            print(f"     BM25 saved to {bm25_path}")
            
            print(f"✅ Document {document_id} processed successfully!\n")
            
            return {
                "status": "indexed",
                "chunks": len(chunks),
                "embedding_dim": dimension
            }
            
        except Exception as e:
            print(f"❌ Error processing document: {e}")
            raise
    
    @staticmethod
    def retrieve_chunks(
        query: str,
        document_id: str,
        machine_code: str,
        top_k: int = 5
    ) -> List[Tuple[str, float]]:
        """Retrieve relevant chunks using hybrid search: BM25 (keywords) + FAISS (semantic)"""
        try:
            # Load metadata and indices
            metadata_path = METADATA_DIR / f"{document_id}.json"
            with open(metadata_path, "r") as f:
                metadata = json.load(f)
            
            chunks = metadata["chunks"]
            
            # Load FAISS index
            index_path = FAISS_DIR / f"{document_id}.faiss"
            faiss_index = faiss.read_index(str(index_path))
            
            # Load BM25 index
            bm25_path = FAISS_DIR / f"{document_id}_bm25.pkl"
            with open(bm25_path, "rb") as f:
                bm25 = pickle.load(f)
            
            # Step 1: BM25 Search (keyword matching)
            print(f"  🔍 BM25 keyword search...")
            query_tokens = query.split()
            bm25_scores = np.array(bm25.get_scores(query_tokens))
            bm25_top_indices = np.argsort(bm25_scores)[::-1][:20]
            bm25_scores_top = bm25_scores[bm25_top_indices]
            
            # Normalize BM25 scores to 0-1 range
            bm25_scores_normalized = (bm25_scores_top - bm25_scores_top.min()) / (bm25_scores_top.max() - bm25_scores_top.min() + 1e-6)
            
            # Step 2: Semantic Search (FAISS)
            print(f"  🧠 FAISS semantic search...")
            query_embedding = get_embedding_model().encode(query, convert_to_numpy=True).astype('float32')
            distances, semantic_top_indices = faiss_index.search(
                np.array([query_embedding]), k=20
            )
            semantic_top_indices = semantic_top_indices[0]
            semantic_distances = distances[0]
            
            # Normalize semantic distances to scores (0-1, inverted)
            semantic_scores_normalized = 1.0 / (1.0 + semantic_distances)
            
            # Step 3: Combine scores (average of BM25 + semantic)
            print(f"  🔀 Combining BM25 + semantic scores...")
            combined_scores = {}
            
            for idx, score in zip(bm25_top_indices, bm25_scores_normalized):
                combined_scores[int(idx)] = combined_scores.get(int(idx), 0) + 0.5 * score
            
            for idx, score in zip(semantic_top_indices, semantic_scores_normalized):
                combined_scores[int(idx)] = combined_scores.get(int(idx), 0) + 0.5 * score
            
            # Get top K by combined score
            sorted_results = sorted(combined_scores.items(), key=lambda x: x[1], reverse=True)[:top_k]
            
            final_results = [
                (chunks[idx], float(score))
                for idx, score in sorted_results
            ]
            
            print(f"  ✅ Retrieved {len(final_results)} relevant chunks\n")
            return final_results
            
        except Exception as e:
            print(f"❌ Error retrieving chunks: {e}")
            return []
    
    @staticmethod
    async def generate_answer(
        query: str,
        document_id: str,
        machine_code: str,
        retrieved_chunks: List[Tuple[str, float]]
    ) -> dict:
        """Generate answer using Groq LLM with retrieved context - tries primary, secondary, tertiary models"""
        
        if not retrieved_chunks:
            return {
                "answer": "⚠️ No relevant information found in the manual. Please escalate to engineer.",
                "confidence": 0.0,
                "sources": [],
                "source_chunks": []
            }
        
        # Build context from chunks with metadata
        context = "\n\n".join([f"[Relevance: {score:.1%}]\n{content}" for content, score in retrieved_chunks])
        
        system_prompt = (
            f"You are ManufactIQ, an expert CNC machine troubleshooting assistant.\n"
            f"You ONLY answer based on the provided manual content. NEVER make up information.\n"
            f"If the manual doesn't contain relevant information, say so explicitly.\n\n"
            f"Machine: {machine_code}\n"
            f"Your response should be:\n"
            f"1. Clear and actionable\n"
            f"2. Grounded in the manual\n"
            f"3. Include page/section references when available\n"
            f"4. Suggest escalation if needed"
        )
        
        user_message = (
            f"Manual Content:\n"
            f"{context}\n\n"
            f"Question: {query}\n\n"
            f"Provide ONLY information from the manual above. If not covered, say 'Not in manual'."
        )
        
        # Try models in order: primary → secondary → tertiary
        models_to_try = [
            (get_primary_model(), "PRIMARY"),
            (get_secondary_model(), "SECONDARY"),
            (get_tertiary_model(), "TERTIARY")
        ]
        
        for model_name, model_tier in models_to_try:
            try:
                print(f"🤖 Calling Groq API with {model_tier} model: {model_name}...")
                response = get_groq_client().chat.completions.create(
                    model=model_name,
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_message}
                    ],
                    temperature=0.3,
                    max_tokens=1024,
                    top_p=0.9
                )
                
                answer = response.choices[0].message.content
                
                # Extract confidence from retrieved chunks
                avg_confidence = sum(score for _, score in retrieved_chunks) / len(retrieved_chunks)
                
                # Build source references with actual chunk content
                source_chunks = [
                    {
                        "chunk_id": i + 1,
                        "relevance_score": float(score),
                        "content": content[:300] + "..." if len(content) > 300 else content
                    }
                    for i, (content, score) in enumerate(retrieved_chunks)
                ]
                
                print(f"✅ Answer generated with {model_tier} model")
                return {
                    "answer": answer,
                    "confidence": float(avg_confidence),
                    "chunks_used": len(retrieved_chunks),
                    "model": f"Groq {model_tier}: {model_name}",
                    "source_chunks": source_chunks,
                    "rag_pipeline": {
                        "embedding_model": "all-MiniLM-L6-v2",
                        "retrieval_method": "Hybrid (BM25 + FAISS)",
                        "search_method": "Semantic + Keyword matching"
                    }
                }
                
            except Exception as e:
                error_msg = str(e)
                print(f"⚠️ {model_tier} model failed: {error_msg[:100]}")
                
                # If it's a decommissioned model error, try next one
                if "decommissioned" in error_msg.lower() or "not found" in error_msg.lower():
                    continue
                else:
                    # For other errors, still try next model
                    continue
        
        # All models failed
        print(f"❌ All Groq models failed")
        return {
            "answer": f"⚠️ Error generating answer: All configured models are unavailable",
            "confidence": 0.0,
            "source_chunks": [],
            "chunks_used": 0
        }
    
    @staticmethod
    async def chat(
        query: str,
        document_id: str,
        machine_code: str
    ) -> dict:
        """Main chat endpoint: retrieve + generate answer"""
        print(f"\n🎯 Query: {query}")
        print(f"📄 Document: {document_id}")
        print(f"🤖 Machine: {machine_code}\n")
        
        # Retrieve relevant chunks
        retrieved_chunks = RAGService.retrieve_chunks(query, document_id, machine_code, top_k=5)
        
        if not retrieved_chunks:
            return {
                "answer": "⚠️ Could not find relevant information in the manual.",
                "confidence": 0.0,
                "sources": [],
                "chunks_used": 0
            }
        
        # Generate answer
        result = await RAGService.generate_answer(query, document_id, machine_code, retrieved_chunks)
        
        print(f"✅ Answer generated\n")
        return result

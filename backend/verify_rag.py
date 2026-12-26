"""
Quick verification that RAG system is working
"""

import os
from dotenv import load_dotenv

load_dotenv()

print("="*70)
print("🔍 RAG System Verification")
print("="*70 + "\n")

# Check 1: Dependencies
print("✅ STEP 1: Checking dependencies...")
try:
    from sentence_transformers import SentenceTransformer, CrossEncoder
    print("   ✅ sentence-transformers")
except:
    print("   ❌ sentence-transformers FAILED")
    exit(1)

try:
    from rank_bm25 import BM25Okapi
    print("   ✅ rank-bm25")
except:
    print("   ❌ rank-bm25 FAILED")
    exit(1)

try:
    import faiss
    print("   ✅ faiss-cpu")
except:
    print("   ❌ faiss-cpu FAILED")
    exit(1)

try:
    from groq import Groq
    print("   ✅ groq")
except:
    print("   ❌ groq FAILED")
    exit(1)

try:
    from pypdf import PdfReader
    print("   ✅ pypdf")
except:
    print("   ❌ pypdf FAILED")
    exit(1)

# Check 2: Groq API Key
print("\n✅ STEP 2: Checking Groq API key...")
if os.getenv("GROQ_API_KEY"):
    print("   ✅ GROQ_API_KEY found in .env")
else:
    print("   ❌ GROQ_API_KEY not found!")
    exit(1)

# Check 3: Directories
print("\n✅ STEP 3: Checking directories...")
from pathlib import Path
Path("./faiss_indices").mkdir(exist_ok=True)
print("   ✅ faiss_indices/")
Path("./metadata").mkdir(exist_ok=True)
print("   ✅ metadata/")
Path("./uploads").mkdir(exist_ok=True)
print("   ✅ uploads/")

# Check 4: RAG Service can import
print("\n✅ STEP 4: Checking RAG service...")
try:
    from rag_service import RAGService
    print("   ✅ RAGService imported")
except Exception as e:
    print(f"   ❌ RAGService import failed: {e}")
    exit(1)

# Check 5: BM25 works
print("\n✅ STEP 5: Testing BM25 search...")
try:
    test_chunks = ["CNC-04 E-404 spindle error", "Maintenance schedule every 50 hours"]
    tokenized = [chunk.split() for chunk in test_chunks]
    bm25 = BM25Okapi(tokenized)
    scores = bm25.get_scores("spindle error".split())
    print(f"   ✅ BM25 search working (scores: {scores})")
except Exception as e:
    print(f"   ❌ BM25 failed: {e}")
    exit(1)

# Check 6: FAISS works
print("\n✅ STEP 6: Testing FAISS...")
try:
    import numpy as np
    test_embeddings = np.random.random((5, 384)).astype('float32')
    index = faiss.IndexFlatL2(384)
    index.add(test_embeddings)
    print(f"   ✅ FAISS working (indexed {index.ntotal} vectors)")
except Exception as e:
    print(f"   ❌ FAISS failed: {e}")
    exit(1)

# Check 7: Groq client can be created
print("\n✅ STEP 7: Testing Groq client...")
try:
    client = Groq(api_key=os.getenv("GROQ_API_KEY"))
    print("   ✅ Groq client created")
except Exception as e:
    print(f"   ❌ Groq client failed: {e}")
    exit(1)

print("\n" + "="*70)
print("🎉 ALL VERIFICATIONS PASSED!")
print("="*70)
print("\n✅ RAG System is ready to use:")
print("   1. Upload PDF document")
print("   2. System will extract text, images, tables")
print("   3. Create FAISS embeddings + BM25 index")
print("   4. Query with /api/chat endpoint")
print("   5. Get answers from Groq LLM\n")

print("Next steps:")
print("   cd backend")
print("   python -m uvicorn main:app --reload")
print("   Upload a CNC manual PDF and start asking questions!\n")

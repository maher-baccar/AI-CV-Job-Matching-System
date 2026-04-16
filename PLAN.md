# AI CV–Job Matching System Implementation Plan

## 1. Project Overview
A sophisticated matching engine that uses Semantic NLP (Hugging Face Transformers) to rank CVs against a job description.

## 2. Technical Stack
- **Backend**: FastAPI, Sentence-Transformers (all-MiniLM-L6-v2), spaCy, Pandas, PyPDF.
- **Frontend**: React (Vite), Framer Motion (Animations), Lucide (Icons), Glassmorphism CSS.

## 3. Core Features
- **Semantic Search**: Uses dense vector embeddings instead of simple keyword matching.
- **Multi-Format Support**: Handles .pdf and .txt files.
- **Real-time Ranking**: Immediate scoring of candidates with a percentage match.
- **Premium UI**: Modern dark-mode interface with glassmorphic components and smooth transitions.

## 4. How to Run
### Backend
1. Install dependencies: `pip install -r requirements.txt`
2. Download spaCy model: `python -m spacy download en_core_web_sm`
3. Start the server: `python main.py`

### Frontend
1. Navigate to `/frontend`: `cd frontend`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

## 5. Next Steps
- Add support for .docx files using `python-docx`.
- Implement FAISS for faster matching with huge datasets.
- Add "Key Skills Extracted" section to the results.

# 🚀 AI CV–Job Matching System

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/) 
[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-v0.100+-009688.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-v18-61DAFB.svg)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An intelligent recruitment engine that leverages **State-of-the-Art NLP Transformers** to rank job candidates with semantic precision. This system goes beyond keyword matching to understand the actual context, skills, and experience described in resumes.

---

## ✨ Key Features

- **🧠 Semantic Ranking**: Uses `all-MiniLM-L6-v2` Sentence Transformers to calculate deep mathematical similarity between job descriptions and CVs.
- **📄 Multi-Format Processing**: Asynchronous extraction of high-detail text from **PDF** and **TXT** files.
- **⚡ Real-time Analysis**: Instant ranking of dozens of candidates with percentage-based matching scores.
- **💎 Premium Dashboard**: A glassmorphic, dark-mode React interface with smooth cinematic animations (Framer Motion).
- **🏗️ Industrial Grade**: Built with **FastAPI** for high-concurrency performance.

---

## 🛠️ Technical Architecture

### 1. The AI Engine (Backend)
The backend uses a three-stage NLP pipeline:
*   **Preprocessing**: `spaCy` handles lemmatization, stop-word removal, and noise reduction.
*   **Embedding**: Reperesents documents as 384-dimensional dense vectors using a pre-trained Transformer model.
*   **Similarity Scoring**: High-speed Cosine Similarity calculation to determine the "semantic distance" between requirements and candidates.

### 2. The Dashboard (Frontend)
*   **Design System**: Modern Glassmorphism using Vanilla CSS + Tailwind-ready structure.
*   **Interactivity**: drag-and-drop file support and real-time state management via Axios.
*   **Visuals**: Lucide Icons and Framer Motion for a fluid, premium feel.

---

## 🚀 Installation & Setup

### Prerequisites
- Python 3.9+ 
- Node.js 18+
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/maher-baccar/AI-CV-Job-Matching-System.git
cd ai-cv-matcher
```

### 2. Backend Setup
```bash
# Install dependencies
pip install -r requirements.txt

# Download the Language Model
python -m spacy download en_core_web_sm

# Start the API
python main.py
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## � Testing the System

To see the system in action:
1.  Open the dashboard at `http://localhost:5173`.
2.  Paste a complex **Job Description** (e.g., looking for a "Senior AI Engineer").
3.  Upload the sample CVs from the `/cvs` folder.
4.  Observe as the AI accurately ranks specialists higher than generalists.

---

## 🗺️ Roadmap
- [ ] Support for **.docx** and **.doc** formats.
- [ ] **FAISS Integration** for ultra-fast matching with 10k+ candidates.
- [ ] AI-generated **Candidate Summaries** and "Top Skills" extraction.
- [ ] Exportable Ranking Reports (PDF/Excel).

---

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request. 

## ⚖️ License
Distributed under the MIT License. See `LICENSE` for more information.

---
*Created with ❤️ by [Maher Baccar]*

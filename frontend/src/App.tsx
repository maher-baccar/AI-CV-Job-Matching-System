import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle, Search, TrendingUp, User } from 'lucide-react';

interface Ranking {
  id: string;
  name: string;
  score: number;
}

interface MatchResponse {
  rankings: Ranking[];
  cv_count: number;
}

function App() {
  const [jobDescription, setJobDescription] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Ranking[] | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async () => {
    if (!jobDescription || files.length === 0) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('job_description', jobDescription);
    files.forEach((file) => {
      formData.append('files', file);
    });

    try {
      const response = await axios.post<MatchResponse>('http://localhost:8000/match', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResults(response.data.rankings);
    } catch (error) {
      console.error('Matching failed:', error);
      alert('Error connecting to matching engine. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          AI CV Matching
        </motion.h1>
        <p className="subtitle">Precision AI-driven candidate ranking using Semantic NLP</p>
      </header>

      <div className="grid-layout">
        {/* Left Col: Job Details */}
        <motion.div
          className="glass p-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
            <FileText size={24} color="#4285f4" />
            <h2 style={{ margin: 0 }}>Job Description</h2>
          </div>
          <textarea
            placeholder="Paste the job requirements here..."
            rows={12}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />

          <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <Upload size={24} color="#4285f4" />
              <h2 style={{ margin: 0 }}>Upload CVs</h2>
            </div>
            <label className="upload-area" style={{ display: 'block' }}>
              <input
                type="file"
                multiple
                accept=".pdf,.txt"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <TrendingUp size={40} style={{ opacity: 0.5, marginBottom: '1rem' }} />
              <p>{files.length > 0 ? `${files.length} files selected` : "Drop CVs here or click to browse"}</p>
              <span className="subtitle" style={{ fontSize: '0.9rem' }}>Supports PDF and TXT</span>
            </label>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading || !jobDescription || files.length === 0}
            style={{ width: '100%', marginTop: '2rem' }}
          >
            {loading ? 'Analyzing with AI...' : 'Rank Candidates'}
          </button>
        </motion.div>

        {/* Right Col: Results */}
        <motion.div
          className="glass p-6"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
            <Search size={24} color="#9b51e0" />
            <h2 style={{ margin: 0 }}>Ranked Results</h2>
          </div>

          {!results && !loading && (
            <div style={{ textAlign: 'center', padding: '4rem 0', opacity: 0.5 }}>
              <User size={64} style={{ marginBottom: '1rem' }} />
              <p>Upload CVs to see semantic rankings</p>
            </div>
          )}

          {loading && (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <div className="spinner" style={{
                width: '40px',
                height: '40px',
                border: '4px solid rgba(255,255,255,0.1)',
                borderTop: '4px solid #4285f4',
                borderRadius: '50%',
                margin: '0 auto',
                animation: 'spin 1s linear infinite'
              }}></div>
              <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
              <p style={{ marginTop: '1rem' }}>Embedding and scoring...</p>
            </div>
          )}

          <AnimatePresence>
            {results && results.map((result, index) => (
              <motion.div
                key={result.id}
                className="glass result-card card-gradient"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    {index === 0 ? <CheckCircle color="#34a853" size={20} /> : index + 1}
                  </div>
                  <span style={{ fontWeight: 600 }}>{result.name}</span>
                </div>
                <div className={`score-badge ${result.score > 80 ? 'score-high' : ''}`}>
                  {result.score.toFixed(1)}% Match
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

export default App;

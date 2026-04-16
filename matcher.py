import spacy
from sentence_transformers import SentenceTransformer, util
import pandas as pd
from pypdf import PdfReader
import io
import numpy as np

class CVMatcher:
    def __init__(self, model_name='all-MiniLM-L6-v2'):
        # Load spaCy for text cleaning
        try:
            self.nlp = spacy.load("en_core_web_sm")
        except:
            # If not found, we'll need to download it in the setup script
            self.nlp = None
        
        # Load Sentence Transformer model
        self.model = SentenceTransformer(model_name)

    def preprocess(self, text):
        if not self.nlp:
            return text.lower().strip()
        
        doc = self.nlp(text.lower())
        # Filter out stop words and punctuation, and lemmatize
        tokens = [token.lemma_ for token in doc if not token.is_stop and not token.is_punct and not token.is_space]
        return " ".join(tokens)

    def extract_text_from_pdf(self, pdf_bytes):
        reader = PdfReader(io.BytesIO(pdf_bytes))
        text = ""
        for page in reader.pages:
            text += page.extract_text()
        return text

    def get_embeddings(self, texts):
        return self.model.encode(texts, convert_to_tensor=True)

    def match(self, job_description, cv_list):
        """
        job_description: str
        cv_list: list of dicts {'id': str, 'text': str}
        """
        texts = [cv['text'] for cv in cv_list]
        
        # Encode JD and CVs
        jd_embedding = self.model.encode(job_description, convert_to_tensor=True)
        cv_embeddings = self.model.encode(texts, convert_to_tensor=True)
        
        # Compute cosine similarity
        cosine_scores = util.cos_sim(jd_embedding, cv_embeddings)[0]
        
        # Add scores to the list
        results = []
        for i, cv in enumerate(cv_list):
            results.append({
                'id': cv['id'],
                'name': cv.get('name', f"CV {i+1}"),
                'score': float(cosine_scores[i].item()) * 100
            })
            
        # Sort by score descending
        results.sort(key=lambda x: x['score'], reverse=True)
        return results

matcher = CVMatcher()

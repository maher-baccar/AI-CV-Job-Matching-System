from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import uvicorn
from matcher import matcher

app = FastAPI(title="AI CV-Job Matching API")

# Enable CORS for frontend interaction
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/match")
async def match_cvs(
    job_description: str = Form(...),
    files: List[UploadFile] = File(...)
):
    cv_data = []
    
    for file in files:
        content = await file.read()
        filename = file.filename
        
        if filename.endswith('.pdf'):
            text = matcher.extract_text_from_pdf(content)
        else:
            text = content.decode('utf-8', errors='ignore')
            
        cv_data.append({
            'id': filename,
            'name': filename,
            'text': text
        })
    
    if not cv_data:
        return {"error": "No CVs provided"}
        
    results = matcher.match(job_description, cv_data)
    
    return {
        "job_description_length": len(job_description),
        "cv_count": len(cv_data),
        "rankings": results
    }

@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

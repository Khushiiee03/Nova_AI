import os

from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai

from services.pdf_reader import extract_text_from_pdf

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-2.5-flash")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "message": "NovaAI Backend is Running 🚀"
    }


@app.post("/chat")
def chat(request: ChatRequest):
    response = model.generate_content(request.message)

    return {
        "reply": response.text
    }


@app.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):
    pdf_text = extract_text_from_pdf(file)

    return {
        "filename": file.filename,
        "characters": len(pdf_text),
        "preview": pdf_text[:1000]
    }
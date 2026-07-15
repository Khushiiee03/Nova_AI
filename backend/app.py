import os

from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai

from services.pdf_reader import extract_text_from_pdf

# Load environment variables
load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Updated model
model = genai.GenerativeModel("gemini-flash-latest")

# Store uploaded PDF text
uploaded_pdf_text = ""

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
    global uploaded_pdf_text

    try:
        if uploaded_pdf_text:
            prompt = f"""
You are NovaAI, an intelligent AI assistant.

Answer ONLY using the uploaded PDF.

================ PDF =================

{uploaded_pdf_text}

======================================

User Question:
{request.message}
"""

            response = model.generate_content(prompt)

        else:
            response = model.generate_content(request.message)

        return {
            "reply": response.text
        }

    except Exception as e:
        print("\n========== GEMINI ERROR ==========")
        print(e)
        print("==================================\n")

        return {
            "reply": f"Backend Error: {str(e)}"
        }


@app.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):
    global uploaded_pdf_text

    try:
        uploaded_pdf_text = extract_text_from_pdf(file)

        return {
            "success": True,
            "filename": file.filename,
            "characters": len(uploaded_pdf_text)
        }

    except Exception as e:
        print("\n========== PDF ERROR ==========")
        print(e)
        print("================================\n")

        return {
            "success": False,
            "error": str(e)
        }
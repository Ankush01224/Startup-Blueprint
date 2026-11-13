"""
FastAPI entry point — Startup Blueprint Generator AI
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config import FRONTEND_URL
from routes.generate import router as generate_router
from routes.history import router as history_router

app = FastAPI(
    title="Startup Blueprint Generator AI",
    description="Turn your startup idea into a complete business plan using IBM Granite.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL, "http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(generate_router, prefix="/api")
app.include_router(history_router, prefix="/api")


@app.get("/")
def root():
    return {"status": "ok", "message": "Startup Blueprint Generator AI — Backend running"}


@app.get("/health")
def health():
    return {"status": "healthy"}

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.connection import Base, engine
from app.models import User, RefreshToken
from app.api.auth import router as auth_router


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Enterprise Knowledge Intelligence API",
    description="AI-powered enterprise knowledge and document assistant",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Authentication routes
app.include_router(auth_router)


@app.get("/")
def root():
    return {
        "message": "Enterprise Knowledge Intelligence API is running"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "backend"
    }
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import List, Optional
import asyncpg
import os
from dotenv import load_dotenv
from datetime import datetime

load_dotenv()

app = FastAPI(title="Semafora API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_URL = os.getenv("DB_URL")


async def get_db_connection():
    if not DB_URL:
        raise HTTPException(
            status_code=503,
            detail="Database not configured. Please set DB_URL in .env"
        )
    return await asyncpg.connect(DB_URL)


async def init_db():
    """Create the contacts table if it doesn't exist."""
    if not DB_URL:
        print("⚠️  DB_URL not set — skipping database initialization.")
        return
    try:
        conn = await asyncpg.connect(DB_URL)
        await conn.execute("""
            CREATE TABLE IF NOT EXISTS contacts (
                id          SERIAL PRIMARY KEY,
                name        VARCHAR(255) NOT NULL,
                company     VARCHAR(255),
                email       VARCHAR(255) NOT NULL,
                phone       VARCHAR(50),
                platforms   TEXT[],
                budget      VARCHAR(100),
                goal        TEXT,
                message     TEXT,
                source      VARCHAR(100),
                created_at  TIMESTAMP DEFAULT NOW()
            )
        """)
        await conn.close()
        print("✅ Database ready.")
    except Exception as e:
        print(f"⚠️  Could not connect to database: {e}")


@app.on_event("startup")
async def startup():
    await init_db()


class ContactRequest(BaseModel):
    name: str
    company: Optional[str] = None
    email: str
    phone: Optional[str] = None
    platforms: Optional[List[str]] = []
    budget: Optional[str] = None
    goal: Optional[str] = None
    message: str
    source: Optional[str] = None


class ContactResponse(BaseModel):
    success: bool
    message: str
    id: Optional[int] = None


@app.get("/api/health")
async def health():
    return {"status": "ok", "service": "Semafora API"}


@app.post("/api/contact", response_model=ContactResponse)
async def submit_contact(data: ContactRequest):
    try:
        conn = await get_db_connection()
        row = await conn.fetchrow(
            """
            INSERT INTO contacts
                (name, company, email, phone, platforms, budget, goal, message, source)
            VALUES
                ($1, $2, $3, $4, $5, $6, $7, $8, $9)
            RETURNING id
            """,
            data.name,
            data.company,
            data.email,
            data.phone,
            data.platforms,
            data.budget,
            data.goal,
            data.message,
            data.source,
        )
        await conn.close()
        return ContactResponse(
            success=True,
            message="Contacto registrado correctamente.",
            id=row["id"],
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al guardar: {str(e)}")

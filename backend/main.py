from datetime import datetime, timezone
from pathlib import Path
import sqlite3
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, EmailStr

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
DB_PATH = BASE_DIR / "backend" / "contacts.db"

app = FastAPI(title="Gayathri M Portfolio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def init_db() -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS contact_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


@app.on_event("startup")
def on_startup() -> None:
    init_db()


class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    message: str


PORTFOLIO_DATA = {
    "profile": {
        "name": "GAYATHRI M",
        "location": "Pattukkottai, Tamil Nadu",
        "phone": "+91 7550143620",
        "email": "gayathrimathiyalagan5@gmail.com",
        "linkedin": "https://linkedin.com/in/gayathri-mathiyalagan-9523b7342",
        "github": "https://github.com/gayathrimathiyalagan5-cloud",
        "objective": (
            "Motivated M.Sc. Computer Science student seeking an entry-level opportunity "
            "to apply academic knowledge, programming skills, and problem-solving abilities "
            "while contributing to organizational goals and continuing to learn and grow professionally."
        ),
    },
    "highlights": [
        {
            "id": "python-sql",
            "title": "PYTHON & SQL",
            "subtitle": "Core Programming",
            "summary": "Building structured logic and data-driven applications using Python and SQL alongside web fundamentals.",
        },
        {
            "id": "web-dev",
            "title": "WEB STACK",
            "subtitle": "HTML, CSS & JS",
            "summary": "Crafting responsive web interfaces with clean structure, styling, and interactive client behavior.",
        },
        {
            "id": "locker-project",
            "title": "LOCKER SYSTEM",
            "subtitle": "Academic Project",
            "summary": "Web-based Automated Bank Locker System managing allocation workflows, security needs, and reduced manual effort.",
        },
        {
            "id": "typewriting",
            "title": "TYPEWRITING",
            "subtitle": "45 WPM First Class",
            "summary": "First Class in Senior Grade Typewriting (English, 45 WPM), Government Technical Examinations, Tamil Nadu (2024).",
        },
        {
            "id": "abacus",
            "title": "ABACUS LEVEL V",
            "subtitle": "Bright Brain Cert.",
            "summary": "Earned Bright Brain Abacus Level V Certification along with active technical and cultural symposium participation.",
        },
    ],
    "pillars": [
        {
            "key": "academic",
            "label": "Academic\nFoundation",
            "heading": "Steady Computer Science Progression",
            "description": (
                "Pursuing M.Sc. Computer Science (2025-2027) at Shrimati Indira Gandhi College, Tiruchirappalli "
                "(Bharathidasan University), following B.Sc. Computer Science (2022-2025) at A.V.V.M. Sri Pushpam College, "
                "Poondi, Thanjavur with 84.57%, HSC (2022) at 76.5%, and SSLC (2020) at 91.8%."
            ),
        },
        {
            "key": "problem-solving",
            "label": "Analytical\nMindset",
            "heading": "Structured Problem Solving",
            "description": (
                "Brings analytical thinking, critical decision-making, adaptability, learning agility, "
                "and time and priority management across coursework and practical web development."
            ),
        },
        {
            "key": "certifications",
            "label": "Certifications &\nAchievements",
            "heading": "Verified Milestones & Events",
            "description": (
                "Certified in Bright Brain Abacus Level V and First Class Senior Grade Typewriting in English (45 WPM, 2024), "
                "with participation in SPIBA 2025, Web Warriors 2K23, and PECSAM 2K23."
            ),
        },
    ],
    "education_timeline": [
        {
            "period": "2025-2027",
            "degree": "M.Sc. Computer Science",
            "institution": "Shrimati Indira Gandhi College, Tiruchirappalli",
            "meta": "Bharathidasan University | Pursuing",
        },
        {
            "period": "2022-2025",
            "degree": "B.Sc. Computer Science",
            "institution": "A.V.V.M. Sri Pushpam College, Poondi, Thanjavur",
            "meta": "Bharathidasan University | Percentage: 84.57%",
        },
        {
            "period": "2022",
            "degree": "HSC (Class XII)",
            "institution": "Sri Krishna Matriculation Higher Secondary School",
            "meta": "76.5%",
        },
        {
            "period": "2020",
            "degree": "SSLC (Class X)",
            "institution": "Sri Krishna Matriculation Higher Secondary School",
            "meta": "91.8%",
        },
    ],
    "featured_cards": [
        {
            "title": "AUTOMATED BANK LOCKER SYSTEM",
            "description": (
                "Web-based application built with HTML, CSS, JavaScript, and PHP to manage bank locker allocation, "
                "analyze customer and security requirements, and streamline allocation while cutting manual work."
            ),
            "target": "#skills-grid",
        },
        {
            "title": "ACADEMIC & TECHNICAL MILESTONES",
            "description": (
                "Participated in SPIBA 2025 (Rangoli Event), Web Warriors 2K23 symposium, and PECSAM 2K23 symposium; "
                "earned Bright Brain Abacus Level V and First Class Senior Grade Typewriting (45 WPM, 2024)."
            ),
            "target": "#contact",
        },
    ],
    "outlined_blocks": [
        {
            "title": "PROGRAMMING & WEB",
            "category": "skills",
            "details": "Python, SQL, HTML, CSS, and JavaScript for application logic and responsive interfaces.",
        },
        {
            "title": "OFFICE PRODUCTIVITY",
            "category": "skills",
            "details": "MS Word, MS Excel, and Microsoft PowerPoint for documentation, sheets, and presentations.",
        },
        {
            "title": "BANK LOCKER PROJECT",
            "category": "project",
            "details": "Automated Bank Locker System focused on locker allocation workflows and security requirements.",
        },
        {
            "title": "CORE COMPETENCIES",
            "category": "skills",
            "details": "Analytical thinking, problem solving, critical decision-making, adaptability, and priority management.",
        },
        {
            "title": "ACADEMIC RECORDS",
            "category": "project",
            "details": "M.Sc. CS (2025-2027), B.Sc. CS (84.57%, 2022-2025), HSC (76.5%, 2022), and SSLC (91.8%, 2020).",
        },
        {
            "title": "CERTIFICATIONS & EVENTS",
            "category": "certs",
            "details": "Abacus Level V, Senior Grade Typewriting 45 WPM First Class (2024), SPIBA 2025, Web Warriors & PECSAM 2K23.",
        },
    ],
}


@app.get("/")
def serve_index():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.get("/api/portfolio")
def get_portfolio():
    return PORTFOLIO_DATA


@app.post("/api/contact")
def submit_contact(payload: ContactMessage):
    clean_name = payload.name.strip()
    clean_message = payload.message.strip()
    if not clean_name or not clean_message:
        raise HTTPException(status_code=400, detail="Name and message are required.")

    created_at = datetime.now(timezone.utc).isoformat()
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            INSERT INTO contact_messages (name, email, message, created_at)
            VALUES (?, ?, ?, ?)
            """,
            (clean_name, str(payload.email), clean_message, created_at),
        )
        conn.commit()

    return {
        "status": "saved",
        "detail": f"Thank you, {clean_name}. Your message has been saved.",
    }


app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
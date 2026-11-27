# Startup Blueprint Generator AI

> Turn your startup idea into a complete business plan in under 60 seconds — powered by **IBM Granite** via watsonx.ai.

---

## Architecture

```
User → React + Tailwind UI → FastAPI Backend
                                  ├── IBM Granite LLM (watsonx.ai)
                                  └── RAG Knowledge Base
                                          ↓
                              Business Blueprint (8 Sections)
                                  ├── PDF Export
                                  ├── Pitch Deck
                                  └── Save History
```

## Features

| # | Feature | Description |
|---|---------|-------------|
| 1 | **Startup Idea Generator** | Name, tagline, one-line pitch |
| 2 | **Business Model Canvas** | Problem, solution, UVP, revenue, costs, channels |
| 3 | **Market Analysis** | TAM / SAM / SOM, trends, growth opportunities |
| 4 | **Competitor Analysis (RAG)** | Startup India, YC, TechCrunch knowledge base |
| 5 | **Funding Advisor** | Startup India, MSME, SIDBI, AI grants, incubators |
| 6 | **Tech Stack Generator** | Recommended frontend/backend/AI/IBM stack |
| 7 | **MVP Planner** | 4-week week-wise roadmap + success metrics |
| 8 | **Pitch Deck Generator** | 6-slide auto-generated deck outline |
| 9 | **PDF Export** | Download `Startup_Blueprint.pdf` |
| 10 | **Save History** | localStorage + optional MongoDB persistence |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion |
| Backend | FastAPI, Python 3.11, Pydantic v2 |
| AI | IBM Granite 13B Instruct via watsonx.ai |
| Database | MongoDB (optional, in-memory fallback) |
| Deployment | Vercel (frontend), Render (backend) |
| IBM Services | watsonx.ai, IBM Cloud Lite, IBM Cloud Object Storage |

---

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- IBM Cloud account with watsonx.ai project (free tier works)

### 1. Backend

```bash
cd startup-blueprint/backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt

# Configure IBM credentials
cp .env.example .env
# Edit .env and add your WATSONX_API_KEY and WATSONX_PROJECT_ID

uvicorn app:app --reload --port 8000
```

### 2. Frontend

```bash
cd startup-blueprint/frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

> **No IBM API key?** The app works out of the box with a built-in mock that returns realistic placeholder data. Set your real key in `.env` when ready.

---

## Getting IBM Granite API Key

1. Go to [cloud.ibm.com](https://cloud.ibm.com) → Create a **Lite** account (free)
2. Go to **watsonx.ai** → Create a project
3. Navigate to **API Keys** → Generate a new key
4. Copy your **Project ID** from the project settings
5. Add both to `backend/.env`

---

## Folder Structure

```
startup-blueprint/
├── frontend/
│   ├── src/
│   │   ├── pages/          # Home.jsx, History.jsx
│   │   ├── components/     # Section renderers, Navbar, TabPanel, Loader
│   │   ├── hooks/          # usePDFExport.js
│   │   └── services/       # api.js (axios client)
│   └── package.json
├── backend/
│   ├── app.py              # FastAPI entry point
│   ├── config.py           # Environment config
│   ├── routes/             # generate.py, history.py
│   ├── services/           # blueprint.py, granite.py, history.py
│   └── requirements.txt
├── knowledge/              # RAG source documents (PDFs)
└── README.md
```

---

## Deployment

### Frontend → Vercel
```bash
cd frontend && npm run build
# Deploy dist/ to Vercel
```
- Set `VITE_API_BASE_URL` to `https://startup-blueprint-2.onrender.com/api` in the Vercel project's environment variables, then redeploy.
- For local development, copy `frontend/.env.example` to `frontend/.env`; the Vite proxy remains the default if the variable is unset.

### Backend → Render
- Connect GitHub repo to Render
- Set environment variables (WATSONX_API_KEY, etc.) and set `FRONTEND_URL` to the deployed frontend origin so browser requests pass CORS checks.
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn app:app --host 0.0.0.0 --port $PORT`

---

*Built for IBM EduNet Internship — Final Project Submission*

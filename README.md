# AI Marketing Campaign Generator (CampaignCraft AI)

A modern, production-ready AI-powered SaaS web application that helps businesses, freelancers, startups, and marketers generate complete end-to-end marketing campaigns in seconds.

---

## 🌟 Key Features

* **Instant AI Generation**: Create full marketing campaign suites (social copy, email campaigns, SEO assets, visual prompts, 7-day content calendars, 30-day plans, and KPI estimates) in under 20 seconds.
* **Omnichannel Support**: Captions & posts tailored for Instagram, Facebook, LinkedIn, X (Twitter), Google Ads, and Email.
* **Interactive Dashboard**: Statistics, recent campaigns, favorite toggling, and search/filtering.
* **1-Click Quick Presets**: Pre-configured campaign templates (SaaS Launch, E-Commerce Sale, Local Gym Promo).
* **Multi-Format Exporters**: Export campaigns as PDF, DOCX, Markdown, or 1-click clipboard copy.
* **Clean Modern SaaS Design**: Dark/Light mode theme switching, glassmorphism, responsive WCAG layout, and toast notifications.
* **Zero-Friction Fallback Mode**: Client & server fallback generation engines allow testing immediately without requiring an OpenAI API key.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom Glassmorphic Design System
- **Icons**: Lucide React
- **Routing**: React Router v6
- **HTTP Client**: Axios

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite (default zero-config local) / PostgreSQL (Neon) via SQLAlchemy ORM
- **Authentication**: JWT & Passlib (bcrypt password hashing)
- **AI Integration**: OpenAI GPT API with structured JSON output + Fallback Context Synthesis Engine

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Python (v3.10 or higher)

### 1. Backend Setup (FastAPI)
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
The FastAPI backend will run at `http://localhost:8000`. Interactive API documentation is available at `http://localhost:8000/docs`.

### 2. Frontend Setup (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
The React frontend web application will run at `http://localhost:3000`.

---

## 📂 Project Structure

```
Ai campaign generator/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── campaign/     # Tabbed campaign viewer & asset copy
│   │   │   ├── generator/    # Campaign creation form & AI progress loader
│   │   │   ├── history/      # Campaign card grid & quick actions
│   │   │   ├── layout/       # Navbar, Sidebar, Footer
│   │   │   └── ui/           # Buttons, Cards, Inputs, Badges, Skeletons
│   │   ├── context/          # AuthContext, ThemeContext, ToastContext
│   │   ├── pages/            # Dashboard, Generator, History, Profile, Auth
│   │   ├── services/         # Axios API client & Export Service
│   │   ├── types/            # TypeScript interfaces
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
└── backend/
    ├── app/
    │   ├── api/              # Auth & Campaign endpoint routers
    │   ├── core/             # JWT Security & password hashing
    │   ├── db/               # SQLAlchemy models & database session
    │   ├── schemas/          # Pydantic validation schemas
    │   └── services/         # OpenAI API & Campaign Synthesis Engine
    ├── main.py
    └── requirements.txt
```

---

## 🔒 Environment Variables (Optional)

### Backend (`backend/.env`)
```env
SECRET_KEY=your-super-secret-jwt-key
DATABASE_URL=sqlite:///./app.db
OPENAI_API_KEY=sk-proj-your-openai-api-key
```

---

## 📄 License
MIT License. Built for production deployment.

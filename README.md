<div align="center">

<img width="625" height="262" alt="rafic ai" src="https://github.com/user-attachments/assets/b2408ad7-7742-42ba-b486-b97b91234a9f" />


# 🤖 Rafiq رفيق

### AI-Powered School Management & Tutoring Platform

[](https://rafic-ai.netlify.app)[](https://app.netlify.com)[](https://groq.com)[]()[]()

*Empowering Lebanese schools with intelligent administration and personalized AI tutoring*

**Currently deployed at → [Ikhaa National School](https://rafic-ai.netlify.app) 🏫**

</div>

* * *

## 📖 What is Rafiq?

**Rafiq (رفيق)** means *"companion"* in Arabic — and that's exactly what this platform is.

Rafiq is a **full-stack SaaS school management platform** built specifically for Lebanese schools. It combines smart administrative tools with an AI-powered private tutoring experience, creating one unified digital environment for students, teachers, parents, coordinators, and principals.

No frameworks. No backend server. No database fees. Just one powerful `index.html` file that runs anywhere.

> 💡 Built with love for Lebanese education — bilingual, fast, and free to deploy.

* * *

## ✨ Features

### 🏠 Admin Dashboard

* Live statistics: total students, teachers, revenue collected, security alerts
* Real-time activity feed showing the latest 5 platform events
* Pending payment alerts with outstanding balance per student
* Role-aware display that adapts based on who is logged in

### 🪪 ID Card Management

Full digital identity system for every person in the school:

| Role | What's tracked |
| --- | --- |
| 👨‍🎓 Student | Name (EN+AR), grade, DOB, phone, parent name & phone, address, notes |
| 👨‍🏫 Teacher | Name, subjects, grade levels, contact info, department notes |
| 📋 Coordinator | Name, academic scope, contact details |
| ⚙️ Administrator | Name, department, contact info |
| 🎓 Principal | Full profile with tenure notes |

* **Search & filter** by name, ID number, grade, or role in real time
* **Edit** any card with a full-featured modal form
* **Print** a formatted ID card directly from the browser
* **Delete** with confirmation and automatic SIEM security log
* **Bulk Import** — upload a `.csv`, `.txt`, or `.docx` file and import up to 20 records at once with AI-assisted parsing

### 💳 Payment Management

Complete school fee tracking system with Arabic receipt generation:

* Track **total annual fees**, **amount paid**, and **outstanding balance** per student
* Payment status badges: ✅ Paid / 🟠 Partial / ❌ Pending
* Payment methods: Cash, Bank Transfer, Cheque, OMT, WhishMoney
* **Print وصل الدفعات** — a full Arabic payment receipt with:
  * Auto-generated reference number
  * Student name and grade
  * Amount paid and remaining balance
  * Payment method and date
  * Admin signature line
* Edit and delete payment records with full audit logging
* Dashboard summary stats: total collected, total due, pending count

### 👨‍🏫 AI Private Teacher — Grade 5A

The heart of Rafiq — a personalized AI tutor for Grade 5 students:

* **Real homework agenda** loaded day-by-day (Mon–Fri) from Ikhaa National School's actual Grade 5A schedule
* Subjects covered: **Science 🔬, Math 📐, English 🇬🇧, Arabic 🇱🇧, Quran 📖**
* Click any homework item to load the related exercise and start an AI tutoring session
* **Science Workbook exercises** (e.g. E1 — Passage of Light Through Objects) loaded with full question context
* AI gives **hints, not answers** — Socratic teaching style
* **📷 Photo attachment** — snap a photo of your homework and the AI analyzes it using vision AI
* **🎙️ Voice input** — speak your question using the microphone
* Full **conversation history** maintained per session
* Responds in **English or Arabic** based on language toggle

### 💬 Student Wellbeing Chat

A safe, confidential space for students to talk:

* AI companion trained to listen with empathy
* Handles: stress, academic pressure, friendship issues, family concerns
* Warm, non-clinical responses — encourages talking to trusted adults for serious issues
* Never diagnoses or prescribes — keeps everything supportive and age-appropriate
* Voice input supported
* Fully bilingual

### 📊 Analytics & Reports

* **Monthly bar chart** — AI session counts across all 12 months
* **Yearly overview** — platform growth across 2022–2025
* **Subject breakdown** — which subjects students ask about most (with progress bars)
* **Payment overview** — collected vs outstanding with percentage bar
* **User breakdown** — count of each role across the platform

### 🛡️ SIEM Security Dashboard

Enterprise-grade security event monitoring built into the platform:

* Every action is logged automatically: logins, logouts, page navigation, card edits, deletions, payments, bulk imports, language switches
* **4 severity levels:**
  * 🚨 Critical (red) — deletions, security events
  * ⚠️ Warning (orange) — pending payments, logouts, unusual activity
  * ℹ️ Info (blue) — navigation, language changes
  * ✅ Success (green) — logins, saves, imports
* Filter logs by severity
* **Export to CSV** for external audit tools
* Live counters update in real time
* Dashboard stat box always shows current critical alert count

### 🔐 Role-Based Access Control

6 distinct user roles with differentiated login:

| Role | Access Level |
| --- | --- |
| Administrator | Full access — all modules |
| Principal | Full access + overview |
| Coordinator | Academic modules |
| Teacher | Teacher module + wellbeing |
| Student | Teacher + wellbeing only |
| Parent | Payment view only |

### 🌐 English / Arabic Language Toggle

* Full interface translation — every label, button, title, and heading
* RTL layout switch for Arabic mode
* AI responses adapt language automatically
* Voice recognition switches between `en-US` and `ar-LB`

### 🔑 Secure API Key Management

* The Groq API key lives **only on the server**, in the Railway variable `GROQ_API_KEY`
* Browsers talk to `/api/chat` on our own server; the key is never sent to visitors or stored in the page
* The server only allows approved models, caps answer length, and limits each visitor to 20 AI requests per minute
* Header shows ✅ **AI Online** when the key is configured, ⚠️ **AI Offline** when it is missing

* * *

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | Pure HTML5, CSS3, Vanilla JavaScript |
| AI Chat & Teaching | Groq API — `llama-3.3-70b-versatile` |
| AI Vision (photo homework) | Groq API — `meta-llama/llama-4-scout-17b-16e-instruct` |
| Voice Input | Web Speech API (browser-native) |
| Fonts | Google Fonts — Nunito |
| Hosting | Netlify (free tier) |
| Storage | Browser localStorage (API key only) |
| Build tools | None — zero dependencies |

* * *

## 🚀 Getting Started

### Option 1 — Use it directly

Visit **[rafic-ai.netlify.app](https://rafic-ai.netlify.app)** — no installation needed.

### Option 2 — Run locally

    # Clone the repo
    git clone https://github.com/YOUR-USERNAME/rafiq-ai.git
    cd rafiq-ai

    # Start the server (Node 18+, no npm install needed)
    npm start
    # → http://localhost:3000

### Option 3 — Deploy your own copy on Railway

1. Fork this repository
2. Go to [railway.com](https://railway.com) → **New Project → Deploy from GitHub repo**
3. Pick your fork — Railway detects Node and runs `npm start` (see `railway.json`)
4. In the service → **Settings → Networking → Generate Domain**
5. Your own Rafiq instance is live ✅

### First-time setup

1. Get a Groq API key at **console.groq.com → API Keys**
2. In Railway: open the service → **Variables → New Variable**
3. Name: `GROQ_API_KEY`, value: your key → **Add** (Railway redeploys automatically)
4. The header turns **✅ AI Online** — you're ready!

* * *

## 📁 Project Structure

    rafiq-ai/
    ├── index.html        ← Entire platform (single file)
    ├── rafic_ai.png      ← Platform screenshot
    ├── README.md         ← This file
    └── .gitignore        ← Excludes .env and OS files

* * *

## 🔒 Security & Privacy

* ✅ **No API key in source code** — stored in browser localStorage only
* ✅ **No backend server** — nothing to hack or breach
* ✅ **No database** — no student data leaves the browser
* ✅ **Wellbeing chats are session-only** — not stored anywhere
* ✅ **SIEM logs** track all admin actions for accountability
* ✅ **Deletion events** trigger critical-level security alerts
* ⚠️ For production use, consider moving AI calls through a backend proxy to fully hide the API key

* * *

## 🗺️ Roadmap

* [ ] Backend API with Node.js + PostgreSQL for persistent data
* [ ] Parent portal with payment history and receipt download
* [ ] Push notifications for unpaid fees
* [ ] Student progress tracking across subjects
* [ ] Multi-school support (SaaS tenant model)
* [ ] Grade 6, 7, 8 agenda integration
* [ ] Report card generation (PDF export)
* [ ] Mobile app wrapper (Capacitor)

* * *

## 👩‍💻 Author

Built by **Heba Salhab** for Lebanese schools.

> *"Technology should serve education — not complicate it."*

* * *

## 📄 License

MIT License — free to use, modify, and deploy.

* * *

<div align="center">

Made with ❤️ in Lebanon 🇱🇧

**[⭐ Star this repo](https://github.com/YOUR-USERNAME/rafiq-ai)** if Rafiq helped you!

</div>

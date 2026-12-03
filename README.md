<div align="center">

<img width="625" height="262" alt="rafic ai" src="https://github.com/user-attachments/assets/b2408ad7-7742-42ba-b486-b97b91234a9f" />


# 🤖 Rafiq رفيق

### AI-Powered School Management & Tutoring Platform

[![Live Demo](https://img.shields.io/badge/demo-rafic--ai.netlify.app-5DADE2)](https://rafic-ai.netlify.app) [![Netlify](https://img.shields.io/badge/hosted%20on-Netlify-00C7B7)](https://app.netlify.com) [![Groq](https://img.shields.io/badge/AI-Groq-F55036)](https://groq.com) ![No build](https://img.shields.io/badge/build-none-B088D9) [![License: MIT](https://img.shields.io/badge/license-MIT-4CAF50)](LICENSE)

*Empowering Lebanese schools with intelligent administration and personalized AI tutoring*

**Currently deployed at → [Ikhaa National School](https://rafic-ai.netlify.app) 🏫**

</div>

* * *

## 📖 What is Rafiq?

**Rafiq (رفيق)** means *"companion"* in Arabic — and that's exactly what this platform is.

Rafiq is a **full-stack SaaS school management platform** built specifically for Lebanese schools. It combines smart administrative tools with an AI-powered private tutoring experience, creating one unified digital environment for students, teachers, parents, coordinators, and principals.

No frameworks. No backend server. No database fees. Just one powerful `index.html` file that runs anywhere — school data is saved in the browser, with one-click backup and restore.

> 💡 Built with love for Lebanese education — bilingual, fast, and free to deploy.

* * *

## ✨ Features

### 🏠 Admin Dashboard

* Live statistics: total students, teachers, revenue collected, security alerts
* Real-time activity feed showing the latest 5 platform events
* Pending payment alerts with outstanding balance per student
* Role-aware display that adapts based on who is logged in
* **Data backup & restore** — download all school data as a JSON file and restore it on any computer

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
* **Bulk Import** — upload a `.csv`, `.txt`, or `.docx` file (Word tables supported) and import up to 20 records at once. Columns: `Name (EN), Name (AR), Role, Grade, Phone, Email` — or any order with a header row. Optional AI-assisted parsing for messy files (opt-in, sends the file text to Groq)

### 💳 Payment Management

Complete school fee tracking system with Arabic receipt generation:

* Track **total annual fees**, **amount paid**, and **outstanding balance** per student
* Adding a payment for a student who already has a record adds it as a new **installment** (over-payments are blocked)
* Payment status badges: ✅ Paid / 🟠 Partial / ❌ Pending
* Payment methods: Cash, Bank Transfer, Cheque, OMT, WhishMoney
* **Print وصل الدفعات** — a full Arabic payment receipt with:
  * Auto-generated reference number
  * Student name and grade
  * Amount of this installment, total paid and remaining balance
  * Payment method and date
  * Admin signature line
* Edit and delete payment records with full audit logging
* Receipts print in their own clean window (not the whole page)
* Dashboard summary stats: total collected, total due, pending count

### 👨‍🏫 AI Private Teacher — Grade 5A

The heart of Rafiq — a personalized AI tutor for Grade 5 students:

* **Real homework agenda** loaded day-by-day (Mon–Fri) from Ikhaa National School's actual Grade 5A schedule
* Subjects covered: **Science 🔬, Math 📐, English 🇬🇧, Arabic 🇱🇧, Quran 📖**
* Click any homework item to load the related exercise and start an AI tutoring session — the AI is told exactly which homework and exercise the student is working on
* **Science Workbook exercises** (e.g. E1 — Passage of Light Through Objects) loaded with full question context
* AI gives **hints, not answers** — Socratic teaching style
* **📷 Photo attachment** — snap a photo of your homework (automatically resized) and the AI analyzes it using vision AI
* **🎙️ Voice input** — speak your question using the microphone
* Full **conversation history** maintained per session
* Responds in **English or Arabic** based on language toggle

### 💬 Student Wellbeing Chat

A safe, confidential space for students to talk:

* AI companion trained to listen with empathy
* Handles: stress, academic pressure, friendship issues, family concerns
* Warm, non-clinical responses — encourages talking to trusted adults for serious issues
* Never diagnoses or prescribes — keeps everything supportive and age-appropriate
* Shows the **Embrace Lifeline (1564)** and points students to trusted adults if they mention self-harm, abuse or danger
* Voice input supported
* Fully bilingual

### 📊 Analytics & Reports

* **Monthly bar chart** — real AI session counts for each month of the current year
* **Yearly overview** — AI sessions over the last 4 years
* **Subject breakdown** — which subjects students ask about most (with progress bars)
* Usage is counted in the browser — only the date, module and subject are recorded, never chat content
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
* **Export to CSV** for external audit tools (with full timestamps)
* Logs are kept across reloads (last 500 events)
* Live counters update in real time
* Dashboard stat box always shows current critical alert count

### 🔐 Role-Based Access Control

6 distinct user roles — each role only sees its own modules:

| Role | Access Level |
| --- | --- |
| Administrator | Full access — all modules |
| Principal | Full access + overview |
| Coordinator | Academic modules |
| Teacher | Teacher module + wellbeing |
| Student | Teacher + wellbeing only |
| Parent | Payment view only — read-only, and only for their own child (matched by the parent name or phone on the child's ID card) |

> ⚠️ Without a backend, login cannot verify passwords — roles control what is shown in the browser, not real security. See the roadmap.

### 🌐 English / Arabic Language Toggle

* Full interface translation — every label, button, title, and heading
* RTL layout switch for Arabic mode
* Language choice is remembered
* AI responses adapt language automatically
* Voice recognition switches between `en-US` and `ar-LB`

### 🔑 Secure API Key Management

* Groq API key is **never hardcoded** in the source
* Key is stored in browser `localStorage` only
* First-time setup modal guides users to get a free key at console.groq.com
* Header indicator shows ✅ green when configured, ⚠️ red when missing
* Key can be updated or removed at any time; a rejected key is reported clearly
* AI features gracefully degrade with a helpful message if no key is set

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
| Storage | Browser localStorage (school data, logs, API key) |
| Build tools | None — zero dependencies |

* * *

## 🚀 Getting Started

### Option 1 — Use it directly

Visit **[rafic-ai.netlify.app](https://rafic-ai.netlify.app)** — no installation needed.

### Option 2 — Run locally

    # Clone the repo
    git clone https://github.com/salhabheba-cyber/rafiq-ai.git
    
    # Open in browser — that's it!
    open index.html

### Option 3 — Deploy your own copy

1. Fork this repository
2. Go to [netlify.com](https://netlify.com) → New site from Git
3. Connect your fork → Deploy
4. Your own Rafiq instance is live in 2 minutes ✅

### First-time setup

1. Open the app
2. Click the **⚠️ No API Key** button in the header
3. Get your free Groq API key at **console.groq.com → API Keys**
4. Paste it in → Save
5. The header turns **✅ API Key** — you're ready!

* * *

## 📁 Project Structure

    rafiq-ai/
    ├── index.html        ← Entire platform (single file)
    ├── README.md         ← This file
    ├── LICENSE           ← MIT License
    └── .gitignore        ← Excludes .env and OS files

* * *

## 🔒 Security & Privacy

* ✅ **No API key in source code** — stored in browser localStorage only
* ✅ **No backend server** — nothing to hack or breach
* ✅ **No database** — student records stay in the browser (only AI chat messages, and bulk-import files if you opt in to AI parsing, are sent to Groq)
* ✅ **All user input is escaped** before display (protects against script injection)
* ✅ **Wellbeing chats are session-only** — not stored anywhere
* ✅ **SIEM logs** track all admin actions for accountability
* ✅ **Deletion events** trigger critical-level security alerts
* ⚠️ Data lives in one browser — download a backup regularly from the Dashboard
* ⚠️ For production use, consider moving AI calls through a backend proxy to fully hide the API key

* * *

## 🗺️ Roadmap

* [x] Data saved in the browser + backup/restore
* [x] Role-based module access
* [x] Parent payment view (own child only)
* [ ] Backend API with Node.js + PostgreSQL for shared data and real password login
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

**[⭐ Star this repo](https://github.com/salhabheba-cyber/rafiq-ai)** if Rafiq helped you!

</div>

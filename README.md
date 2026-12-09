# Edu2Skill — AI Tech Training Platform

Edu2Skill is an interactive, single-page educational web platform built with React, TypeScript, and Vite. It pairs structured computer science courses and terminal setup tutorials with an embedded, context-aware AI Assistant powered by Google's Gemini REST API.

---

## Key Features

### 1. Structured Learning Tracks
* **Courses (`Courses.tsx`):** Conceptual deep-dives into modern web development, data structures, and APIs (HTML5/ARIA, CSS Flexbox, JavaScript Async/Await, C++ Linked Lists, Python NumPy, RESTful APIs) complete with syntax-highlighted code snippets.
* **Tutorials (`Tutorials.tsx`):** Step-by-step terminal setup guides for developer environments (Fedora Linux GNOME, Docker Engine, WSL2 & Ubuntu, Node.js).
* **Community Reviews (`Blogs.tsx`):** Curated student testimonials and platform updates.

### 2. Context-Aware AI Support Assistant (`SiteChatbot.tsx`)
* **Dynamic Retrieval-Augmented Generation (RAG):** Dynamically serializes live platform data from `src/data/siteData.ts` into system instructions on every request, ensuring accurate catalog lookups without model retraining.
* **Multi-Model REST Integration (`gemini.ts`):** Direct `fetch` integration with Google Gemini REST endpoints (`v1beta`) featuring automatic model fallbacks (`gemini-1.5-flash` → `gemini-2.0-flash` → `gemini-2.5-flash`).
* **Inline Code Tools:** Dedicated **Analyze Code** and **Debug Code** actions for inspecting user-submitted snippets with built-in prompt injection guardrails.
* **Interactive Quiz Generator:** Generates topic-specific multiple-choice assessments directly inside the chat window.

### 3. Styled Document Export (`exportDocx.ts`)
* Converts interactive quiz reports and full chat transcripts into formatted Microsoft Word (`.docx`) files featuring executive header banners, metadata grids, and shaded monospaced code callouts.

---

## Tech Stack

* **Frontend:** React 18, TypeScript, Vite
* **Icons & Styling:** Lucide React, Custom CSS Variables
* **AI Engine:** Google Gemini REST API (`v1beta`)
* **Document Generation:** `docx`

---

## Project Structure

```text
Chatbot/
├── public/                 # Static public assets
├── src/
│   ├── components/         # Reusable UI components (Navbar, Footer, SiteChatbot, InteractiveQuiz)
│   ├── data/               # Central live catalog (siteData.ts) & static rules (siteKnowledgeBase.ts)
│   ├── pages/              # Route views (Home, Courses, Tutorials, Blogs, About, Contact)
│   ├── services/           # REST API client (gemini.ts) & DOCX generator (exportDocx.ts)
│   ├── types/              # TypeScript interfaces
│   ├── App.tsx             # Root application & routing
│   └── main.tsx            # Entry point
├── .env                    # Environment variables (excluded from Git)
├── package.json            # Dependencies and scripts
└── vite.config.ts          # Vite configuration
```

---

## Local Setup & Installation

### Prerequisites
* Node.js (v18 or higher)
* A Google AI Studio API Key

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/edu2skill-chatbot.git
   cd edu2skill-chatbot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY_1=your_gemini_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

---

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository into **Vercel** (Framework Preset: `Vite`).
3. Add `VITE_GEMINI_API_KEY_1` under **Project Settings → Environment Variables**.
4. Deploy.
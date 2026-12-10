# deepdiverepo

An AI-powered code assistant that lets you connect your GitHub account, index repositories into **pgvector**, and chat with your codebase using **RAG (Retrieval-Augmented Generation)** with real-time **Server-Sent Events (SSE)** streaming and file/line citations.

---

## Tech Stack

- **Frontend:** Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS, TanStack React Query, `streamdown`
- **Backend:** Spring Boot 4 (Java 21), Spring Security (OAuth2 Client), Spring Data JPA, Spring AI
- **Database & Vector Store:** PostgreSQL 16 + `pgvector` (Docker)
- **AI / Embeddings:** Gemini (`gemini-3.5-flash-lite` for chat, `gemini-embedding-001` at 1536 dimensions for embeddings)

---

## Features

- **GitHub OAuth2 Login:** Sign in with GitHub; access tokens are encrypted at rest in PostgreSQL.
- **Repository Sync:** Fetch and filter your GitHub repositories (public/private, language, status).
- **Async Code Indexing:** Background indexing pipeline filters out binaries/lockfiles/`node_modules`, chunks source files, generates embeddings, and stores them in `pgvector` (HNSW + cosine distance) with live progress polling.
- **RAG Code Chat:** Real-time SSE token streaming with code-block highlighting and file/line citations.
- **Workspace Overview & Settings:** Repository stats, indexing health, and dark/light theme support.

---

## Local Setup

### Prerequisites
- Java 21
- Node.js 20+
- Docker Desktop
- A GitHub OAuth App (callback URL: `http://localhost:8080/login/oauth2/code/github`)
- A Gemini API key (or OpenAI API key)

### 1. Start PostgreSQL (`pgvector`)
```powershell
docker compose up -d
```

### 2. Start the Backend (port `8080`)
```powershell
cd backend
$env:GEMINI_API_KEY="your-gemini-api-key"
.\mvnw.cmd spring-boot:run -DskipTests
```

### 3. Start the Frontend (port `3000`)
```powershell
cd client
npm install
npm run dev
```

Open **`http://localhost:3000`** in your browser.

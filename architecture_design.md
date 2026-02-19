# Resume Intelligence & Opportunity Recommendation System - Architectural Blueprint

This document outlines the production-level architecture for the **Resume Intelligence** module of "StudMan".

## 1. System Architecture

We will adopt a **Modular Monolith** architecture within the Next.js framework, leveraging Server Actions for backend logic. This provides scalability without the operational overhead of full microservices at this stage, while remaining easy to decompose later.

```mermaid
graph TD
    User[Student] -->|Uploads Resume| Frontend[Next.js Frontend]
    Frontend -->|Server Action| API[API Gateway / Server Actions]
    
    subgraph "Core Services"
        API --> Parser[Resume Parsing Service]
        API --> AI[AI Analysis Service]
        API --> Matcher[Matching Engine]
        API --> Jobs[Job Aggregator Service]
    end
    
    subgraph "Data Layer (Supabase)"
        DB[(PostgreSQL)]
        VectorDB[(pgvector Embeddings)]
        Storage[Object Storage (Resumes)]
    end
    
    subgraph "AI Providers"
        Gemini[Google Gemini API]
        Embeddings[Text Embeddings API]
    end
    
    Parser -->|Raw Text| AI
    AI -->|Structured JSON| DB
    AI -->|Vector Embedding| VectorDB
    Jobs -->|Job Listings| DB
    Jobs -->|Job Embeddings| VectorDB
    Matcher -->|Semantic Search| VectorDB
```

## 2. Technology Stack Recommendation

| Component | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend** | **Next.js 15 (App Router)** + Tailwind CSS | Performance, Server Components, SEO. |
| **Backend Logic** | **Next.js Server Actions** (Node.js runtime) | Type-safe, integrated, easy deployment. |
| **Database** | **Supabase (PostgreSQL)** | Relational data + Auth + Realtime. |
| **Vector Search** | **pgvector** (on Supabase) | Native vector similarity search within Postgres. |
| **Resume Parsing** | `pdf-parse` (PDF), `mammoth` (DOCX) | Lightweight Node.js libraries. |
| **AI Model** | **Gemini 1.5 Flash** | Large context window (1M tokens), fast, cost-effective. |
| **Embeddings** | **text-embedding-004** (Google) | Optimized for semantic retrieval. |
| **Job Fetching** | **RapidAPI (JSearch/LinkedIn)** + Scraping Fallback | Reliable structured data source. |

## 3. Database Schema Design (Supabase)

We need robust relational tables plus vector support.

```sql
-- Enable vector extension
create extension if not exists vector;

-- 1. Resumes Table
create table resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) not null,
  file_url text not null,
  raw_text text,
  file_type text check (file_type in ('pdf', 'docx', 'txt')),
  created_at timestamptz default now()
);

-- 2. Parsed Resume Data (AI Extracted)
create table resume_analyses (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid references resumes(id) on delete cascade unique,
  ats_score int check (ats_score between 0 and 100),
  skills text[], -- Array of extracted skills
  education jsonb, -- Structured education data
  experience jsonb, -- Structured work history
  projects jsonb, -- Structured projects
  summary text,
  feedback jsonb, -- Improvements, missing keywords
  embedding vector(768) -- Semantic vector of the resume
);

-- 3. Job Listings
create table job_listings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  company text not null,
  location text,
  description text,
  url text,
  source text, -- 'linkedin', 'indeed', etc.
  skills_required text[],
  embedding vector(768), -- Semantic vector of job description
  created_at timestamptz default now()
);

-- 4. Job Matches (Cache)
create table job_matches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  job_id uuid references job_listings(id),
  match_score float, -- Cosine similarity score
  status text default 'recommended', -- 'saved', 'applied', 'discarded'
  unique(user_id, job_id)
);
```

## 4. API & Service Design

### A. Resume Parsing Service
-   **Input**: `File` (Blob)
-   **Process**:
    -   Identify type (PDF/DOCX).
    -   Extract text using `pdf-parse` or `mammoth`.
    -   *Future*: Integration with OCR API (e.g., Tesseract.js) if text extraction fails (scanned PDFs).
-   **Output**: Cleaned raw text.

### B. AI Analysis Service
-   **Prompt Strategy**: Use "Chain-of-Thought" prompting to first extract facts, then evaluate.
-   **Prompt Template**:
    ```text
    Role: Senior Technical Recruiter & ATS Expert.
    Task: Analyze the following resume text.
    
    1. EXTRACT: Return structured JSON (Skills, Education, WorkExp).
    2. EVALUATE: Score the resume (0-100) based on impact, quantifiability, and clarity.
    3. IMPROVE: List 3 specific bullet points to rewrite for better impact.
    4. GAP ANALYSIS: Identified missing skills for [Target Role].
    
    Input Text: {resume_text}
    ```

### C. Matching Engine
-   **Strategy**: Hybrid Search (Keyword + Semantic).
    1.  **Semantic**: Compute `cosine_similarity(resume_embedding, job_embedding)`.
    2.  **Keyword**: Filter by location, role type, and hard skills requirements.
-   **Implementation**: use a Postgres function `match_jobs`.

## 5. Implementation Plan

### Phase 1: Foundation (Current)
-   [x] Basic PDF Upload & Text Extraction.
-   [x] Basic AI Scoring (Gemini).
-   [ ] Database Schema Implementation (Resumes, Analyses tables).

### Phase 2: Resume Intelligence
-   [ ] Implement **Structured Data Extraction** (JSON mode).
-   [ ] Improve UI to display structured data (Skills chips, Experience timeline).
-   [ ] Add **DOCX Support**.

### Phase 3: Opportunity Engine
-   [ ] Set up **Job Fetching** (Mock data first, then RapidAPI).
-   [ ] Implement **Embeddings Generation** (Vectorize resumes & jobs).
-   [ ] Create **Matching Logic** (Postgres function).
-   [ ] Build **Recommendations UI**.

## 6. Scalability & Best Practices
-   **Asynchronous Processing**: Resume analysis can take 10-20s. We should use a queue (e.g., BullMQ or Supabase Edge Functions) for background processing to avoid timeouts.
-   **Caching**: Cache job listings and embeddings to reduce API costs.
-   **Rate Limiting**: Limit resume uploads per user to prevent abuse.
-   **Security**: Ensure Resume files are stored in private S3 buckets (Supabase Storage RLS) and never exposed publicly.

## 7. Future Enhancements
-   **Chrome Extension**: To auto-save jobs from LinkedIn to StudMan.
-   **Interview Prep**: Generate interview questions based on the specific resume + job description match.

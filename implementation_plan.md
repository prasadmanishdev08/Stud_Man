# StudMan - Implementation Plan

## Goal Description
Build "StudMan", a comprehensive student management and career orchestration platform. The goal is to provide a "Senior Mentor" experience through an AI-powered web API that integrates Academics, Technical Growth, Social Presence, and Job hunting.

## User Review Required
> [!IMPORTANT]
> **Tech Stack Selection**: I am proposing **Next.js 15 (App Router)** with **TypeScript** and **Tailwind CSS**. This provides the best balance of performance, modern features (Server Components), and developer experience for a complex web app.
>
> **Database**: I recommend **Supabase (PostgreSQL)** for its built-in Authentication, Realtime capabilities, and ease of use with Next.js.
>
> **Design**: We will use **Shadcn/UI** components styled with Tailwind, plus **Framer Motion** for premium "WOW" factor animations.

## Proposed Changes

### Project Structure (New)
We will initialize a new Next.js project in `d:/STUD_MAN`.

#### [NEW] [package.json](file:///d:/STUD_MAN/package.json)
- dependencies: `next`, `react`, `react-dom`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`
- devDependencies: `typescript`, `tailwindcss`, `eslint`

### Core Modules Architecture
1.  **Authentication**: Supabase Auth (Email/Password, Github, Google).
2.  **Database**: Postgres with tables for `Profiles`, `Academics`, `Projects`, `Applications`.
3.  **UI Shell**: A responsive sidebar layout with a premium dark-mode aesthetic.
4.  **Resume Analysis (Jobs Module)**:
    -   **Frontend**: File upload zone (drag & drop), progress indicator, and a results view using `react-markdown` to render the AI feedback.
    -   **Backend**: Server Action to ingest PDF, extract text using `pdf-parse`, and prompt Gemini for an ATS analysis.
    -   **AI Prompting**: Structured prompt to return numeric score, list of missing keywords, and specific formatting advice.

## Verification Plan
### Automated Tests
- Run `npm run build` to verify type safety and build integrity.
- Verify the app launches with `npm run dev`.

### Manual Verification
- User will review the initial landing page and dashboard shell.
- Verify "Premium" feel (fonts, colors, smooth transitions).

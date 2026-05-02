# StudMan - Development Tasks

- [x] **Phase 1: Planning & Architecture**
  - [x] Create detailed implementation plan <!-- id: 0 -->
  - [x] Define technology stack and dependencies <!-- id: 1 -->
  - [x] Design database schema (User, Profile, AcademicRecords) <!-- id: 2 -->
- [/] **Phase 2: Project Initialization**
  - [x] Initialize Next.js application (TypeScript, Tailwind, ESLint) <!-- id: 3 -->
  - [x] Configure Design System (Fonts, Colors, Animations, Shadcn/UI) <!-- id: 4 -->

  - [ ] Set up Project Structure (Components, Lib, server actions) <!-- id: 5 -->
- [ ] **Phase 3: Core Infrastruc
ture**
  - [/] Implement Authentication (Supabase/NextAuth) <!-- id: 6 -->
  - [ ] Set up Database Connection & ORM <!-- id: 7 -->
  - [ ] Create Base Layout (Navigation, Sidebar, Responsive Shell) <!-- id: 8 -->
- [ ] **Phase 4: Core Modules**
  - [ ] **Dashboard** (Overview of all metrics) <!-- id: 9 -->
  - [ ] **Academics Module** (GPA, Course tracking) <!-- id: 10 -->
  - [/] Expand Academics Module <!-- id: 10.1 -->
    - [ ] Create `notes` table in Supabase <!-- id: 10.1.1 -->
    - [ ] Implement `SemesterDetail` page (`/dashboard/academics/[id]`) to show and add subjects (courses) <!-- id: 10.1.2 -->
    - [ ] Implement `SubjectDetail` page (`/dashboard/academics/[semId]/[courseId]`) to show and add notes <!-- id: 10.1.3 -->
    - [ ] Integrate Google Drive API for notes storage <!-- id: 10.1.4 -->
    - [ ] Add interactive effects to new buttons <!-- id: 10.1.5 -->
  - [ ] **Tech Profile** (Skills, GitHub integration) <!-- id: 11 -->
  - [/] **Jobs & Internships** (Resume Intelligence & Opportunity Engine) <!-- id: 12 -->
    - [x] PoC: Basic Resume Upload & Gemini Scoring <!-- id: 12.0 -->
    - [ ] **Infrastructure**: Supabase Setup (Resumes, Analyses, Vector Extension) <!-- id: 12.1 -->
    - [ ] **Resume Processor**: Structured Data Extraction (JSON) <!-- id: 12.3 -->
    - [ ] **Opportunity Engine**: Job Fetching Service (Scrapers/API) <!-- id: 12.4 -->
    - [ ] **Matching System**: Vector Embeddings & Similarity Search <!-- id: 12.5 -->
    - [ ] **UI**: Detailed Analysis Dashboard & Job Recommendations <!-- id: 12.6 -->
- [ ] **Phase 5: Advanced AI Integration**
  - [ ] Implement Networking Assistant (Cold Email Generator) <!-- id: 13 -->
  - [ ] Implement Mock Interview Module <!-- id: 14 -->
- [ ] **Phase 6: Verification & Launch**
  - [ ] End-to-end testing <!-- id: 15 -->
  - [ ] Final UI Polish (Animations, Transitions) <!-- id: 16 -->

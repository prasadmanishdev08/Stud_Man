# Database Schema Design

We will use **Supabase (PostgreSQL)**. The schema is designed to be modular, linking everything back to a central `profiles` table which references `auth.users`.

## 1. Core User Data

### `profiles`
Extends the default Supabase `auth.users`.
- `id`: UUID (Primary Key, references `auth.users.id`)
- `full_name`: Text
- `avatar_url`: Text
- `bio`: Text
- `university`: Text
- `graduation_year`: Integer
- `linkedin_url`: Text
- `github_url`: Text
- `website_url`: Text
- `created_at`: Timestamptz
- `updated_at`: Timestamptz

## 2. Academics Module

### `semesters`
- `id`: UUID (PK)
- `user_id`: UUID (FK -> profiles.id)
- `name`: Text (e.g., "Fall 2024", "Semester 1")
- `start_date`: Date
- `end_date`: Date
- `gpa`: Numeric (Calculated)

### `courses`
- `id`: UUID (PK)
- `semester_id`: UUID (FK -> semesters.id)
- `code`: Text (e.g., "CS101")
- `name`: Text (e.g., "Intro to Computer Science")
- `credits`: Integer
- `grade`: Text (e.g., "A", "B+")
- `status`: Enum ('Enrolled', 'Completed', 'Dropped')

## 3. Tech Profile & Portfolio

### `skills`
- `id`: UUID (PK)
- `user_id`: UUID (FK -> profiles.id)
- `name`: Text (e.g., "React", "Python")
- `category`: Text (e.g., "Frontend", "Backend", "Language")
- `proficiency`: Integer (1-5 or 1-100)

### `projects`
- `id`: UUID (PK)
- `user_id`: UUID (FK -> profiles.id)
- `title`: Text
- `description`: Text
- `technologies`: Text[] (Array of strings)
- `demo_url`: Text
- `repo_url`: Text
- `image_url`: Text

## 4. Career & Jobs

### `job_applications`
- `id`: UUID (PK)
- `user_id`: UUID (FK -> profiles.id)
- `company_name`: Text
- `role`: Text
- `status`: Enum ('Wishlist', 'Applied', 'Interviewing', 'Offer', 'Rejected')
- `applied_date`: Date
- `notes`: Text

## 5. Security Policies (RLS)
- **Select**: Users can see their own data. Public profiles are visible to everyone (optional).
- **Insert/Update/Delete**: Users can only modify their own data.

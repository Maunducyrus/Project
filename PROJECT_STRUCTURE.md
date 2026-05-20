# Revela Project Structure

## Overview

Revela is a three-tier application for intelligent document processing and compliance management.

```
project/
├── Frontend (React + TypeScript)
├── Backend (Python + FastAPI) 
├── Infrastructure (Supabase + Edge Functions)
└── Database (PostgreSQL)
```

---

## Frontend Structure

### `/src`

#### `App.tsx`
- Main router component
- Sets up all routes
- Wraps app in AuthProvider

#### `main.tsx`
- Entry point
- Renders React app
- Applies Tailwind CSS

#### `/context`
- `AuthContext.tsx` - Authentication state management
  - Sign up, sign in, sign out
  - User profile management
  - Session management

#### `/lib`
- `supabase.ts` - Supabase client initialization
  - Connects to Supabase URL
  - Manages API keys
  - Exported singleton instance

#### `/pages`
- `Landing.tsx` - Marketing/home page
  - Feature overview
  - Processing pipeline explanation
  - CTA buttons
  
- `SignUp.tsx` - User registration
  - Form validation
  - Account creation
  - Error handling

- `SignIn.tsx` - User login
  - Email/password auth
  - Session management
  - Redirect to dashboard

- `Dashboard.tsx` - Main application
  - Document list
  - Upload interface
  - Job status tracking
  - User profile display

#### `/types`
- `index.ts` - TypeScript interfaces
  - UserProfile
  - Document
  - ProcessingJob
  - AuthUser

#### `/index.css`
- Tailwind CSS imports
- Global styles

---

## Backend Structure

### `/backend`

#### `/api`
- `main.py` - FastAPI application
  - Endpoint definitions (placeholder)
  - CORS configuration
  - Health check

#### `/services`

##### `document_processor/`
- `main.py` - Document processing
  - File validation
  - Document parsing
  - Text extraction
  - OCR processing

##### `pii_detection/`
- `main.py` - PII detection engine
  - Pattern matching
  - Named Entity Recognition
  - Confidence scoring

##### `policy_engine/`
- `main.py` - Compliance policy evaluation
  - KDPA compliance checks
  - Custom policy rules
  - Risk assessment

##### `content_transform/`
- `main.py` - Content transformation
  - PII redaction
  - Text pseudonymization
  - Document regeneration

#### `requirements.txt`
- Python dependencies
- FastAPI, SQLAlchemy, PyPDF2
- spaCy, pytesseract
- Redis, MinIO, boto3

#### `README.md`
- Backend documentation
- Service descriptions
- Setup instructions

---

## Supabase Structure

### Database

#### Tables
- `user_profiles` - Extended user info
  - id (UUID) - references auth.users
  - full_name, company_name
  - role (reviewer/admin)
  - timestamps

- `documents` - Processing jobs
  - id (UUID)
  - user_id (FK to user_profiles)
  - file_name, file_size
  - status (processing/completed/failed)
  - timestamps

- `processing_jobs` - Task tracking
  - id (UUID)
  - document_id (FK)
  - job_type, status
  - created_at

#### Security
- RLS enabled on all tables
- Row-level policies for data isolation
- Users access only own data

### Edge Functions

#### `/supabase/functions/document-upload`
- HTTP handler for file uploads
- Validates and stores files
- Creates document records
- Triggers processing

#### `/supabase/functions/process-document`
- Orchestrates processing pipeline
- Coordinates between services
- Updates job status
- Handles errors

#### `/supabase/functions/webhook-handler`
- Receives external webhooks
- Processes async events
- Updates database
- No JWT verification (public)

#### `/supabase/migrations`
- Schema definitions
- Initial data setup
- RLS policies
- Indexes

---

## Key Files

### Configuration
- `.env` - Environment variables (local)
- `.env.example` - Template
- `vite.config.ts` - Vite config
- `tailwind.config.js` - Tailwind config
- `tsconfig.app.json` - TypeScript config

### Package Management
- `package.json` - Frontend dependencies
- `package-lock.json` - Lock file
- `backend/requirements.txt` - Python dependencies

### Documentation
- `README.md` - Full documentation
- `SETUP_GUIDE.md` - Quick start guide
- `PROJECT_STRUCTURE.md` - This file

---

## Data Flow

### Authentication
```
User (Frontend)
  ↓
SignUp/SignIn Page
  ↓
Supabase Auth
  ↓
Create/Update user_profiles
  ↓
JWT Token → AuthContext
```

### Document Processing
```
User (Dashboard)
  ↓
Upload File (Frontend)
  ↓
Edge Function: document-upload
  ↓
MinIO (Storage) + Create document record
  ↓
Edge Function: process-document
  ↓
Backend Services (parallel):
  - Document Processor (parsing/OCR)
  - PII Detector (sensitive data)
  - Policy Engine (compliance)
  - Content Transform (redaction)
  ↓
Update processing_jobs status
  ↓
Store results in documents table
  ↓
Dashboard refreshes and shows results
```

---

## Dependencies

### Frontend
- `react` - UI framework
- `react-dom` - React rendering
- `react-router-dom` - Routing
- `@supabase/supabase-js` - Backend client
- `lucide-react` - Icons
- `tailwindcss` - Styling
- `typescript` - Type safety

### Backend
- `fastapi` - Web framework
- `sqlalchemy` - ORM
- `pydantic` - Data validation
- `PyPDF2` - PDF parsing
- `spacy` - NLP/NER
- `redis` - Caching
- `minio` - Object storage
- `psycopg2` - PostgreSQL driver

---

## Development

### Running Locally
```bash
# Frontend
npm run dev                    # Start dev server
npm run build                 # Build for production
npm run typecheck            # Type checking
npm run lint                 # Linting

# Backend
python -m venv venv          # Create environment
source venv/bin/activate     # Activate
pip install -r requirements.txt
python -m api.main           # Start API
```

### Folder Naming Conventions
- `/pages` - Full page components
- `/components` - Reusable components
- `/context` - React context
- `/lib` - Utilities and clients
- `/types` - TypeScript definitions
- `/services` - Backend service modules
- `/api` - API endpoints

---

## Deployment

### Frontend
- Build: `npm run build`
- Output: `dist/`
- Deploy to: Vercel, Netlify, or static hosting

### Backend
- Containerize with Docker
- Deploy to: Kubernetes, ECS, or cloud VM

### Database
- Supabase handles PostgreSQL
- Migrations apply automatically

### Edge Functions
- Deploy via Supabase dashboard
- Auto-scaling included

---

**Version:** 0.1.0
**Last Updated:** 2026-05-19

# Revela: Document Intelligence Platform

Revela is an enterprise-grade document processing platform that uses advanced AI/ML to automate compliance reviews, detect sensitive information (PII), and transform unstructured data into actionable insights. Built with compliance standards like KDPA (Korean Data Protection Act) in mind.

## Overview

The platform consists of three main layers:

- **Frontend**: React/TypeScript web application with Tailwind CSS
- **Backend**: Python FastAPI services for document processing
- **Infrastructure**: Supabase (PostgreSQL + Auth) + Edge Functions

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Users                                │
│         (Reviewer / Admin)                              │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼──────────────┐
        │   Frontend (React/TS)     │
        │   - Authentication        │
        │   - Document Upload       │
        │   - Dashboard & Tracking  │
        └────────────────┬──────────┘
                         │
        ┌────────────────▼──────────────────────┐
        │    Supabase Edge Functions            │
        │   - Document Upload Handler           │
        │   - Processing Orchestrator           │
        │   - Webhook Handlers                  │
        └────────────────┬──────────────────────┘
                         │
        ┌────────────────▼──────────────────────┐
        │      Backend Services (Python)        │
        │   - Document Processing               │
        │   - PII Detection                     │
        │   - Policy Engine                     │
        │   - Content Transform                 │
        └────────────────┬──────────────────────┘
                         │
        ┌────────────────▼──────────────────────┐
        │        Data Layer                     │
        │   - Supabase PostgreSQL               │
        │   - MinIO Object Storage              │
        │   - Redis Queue                       │
        └───────────────────────────────────────┘
```

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.9+
- Supabase account
- Git

### Frontend Setup

1. **Clone and Install**
   ```bash
   git clone <repository>
   cd project
   npm install
   ```

2. **Environment Configuration**
   Create `.env` file with Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

3. **Development Server**
   ```bash
   npm run dev
   ```
   Application runs on `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   npm run preview
   ```

### Backend Setup

1. **Python Environment**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **Environment Configuration**
   Create `.env` in backend directory:
   ```env
   DATABASE_URL=postgresql://user:password@localhost/revela
   MINIO_ENDPOINT=localhost:9000
   MINIO_ACCESS_KEY=minioadmin
   MINIO_SECRET_KEY=minioadmin
   REDIS_URL=redis://localhost:6379
   ```

3. **Start API Server**
   ```bash
   python -m api.main
   ```
   API available at `http://localhost:8000`
   Documentation: `http://localhost:8000/docs`

### Database Setup

The Supabase database is automatically provisioned and configured with:

- User authentication via Supabase Auth
- Document tracking tables
- Processing job queues
- Row-Level Security (RLS) policies

**Migrations** are in `supabase/migrations/` and applied automatically.

## Project Structure

```
project/
├── src/
│   ├── context/           # React context (Auth)
│   ├── lib/              # Utilities (Supabase client)
│   ├── pages/            # Page components
│   │   ├── Landing.tsx   # Home page
│   │   ├── SignUp.tsx    # Registration
│   │   ├── SignIn.tsx    # Login
│   │   └── Dashboard.tsx # Main app
│   ├── types/            # TypeScript definitions
│   ├── App.tsx           # Router setup
│   └── main.tsx          # Entry point
├── backend/
│   ├── api/              # FastAPI application
│   ├── services/
│   │   ├── document_processor/
│   │   ├── pii_detection/
│   │   ├── policy_engine/
│   │   └── content_transform/
│   └── requirements.txt
├── supabase/
│   ├── migrations/       # Database migrations
│   └── functions/        # Edge functions
└── README.md
```

## Frontend Features

### Pages

- **Landing Page** (`/`)
  - Marketing overview
  - Feature highlights
  - Processing pipeline explanation

- **Sign Up** (`/signup`)
  - User registration
  - Company information
  - Account creation

- **Sign In** (`/signin`)
  - User authentication
  - Session management

- **Dashboard** (`/dashboard`)
  - Document upload
  - Processing status tracking
  - Document history
  - Compliance results

### Authentication

- Email/password authentication via Supabase
- JWT-based session management
- Automatic token refresh
- Protected routes

### Styling

- Tailwind CSS for responsive design
- Lucide React icons
- Mobile-first approach
- Accessible color contrasts

## Backend Services

### Document Processor
- File validation (type, size, integrity)
- PDF and DOCX parsing
- OCR text extraction
- Metadata extraction

### PII Detection
- Pattern-based detection (SSN, credit cards, emails, phone)
- Named Entity Recognition (spaCy)
- Confidence scoring
- Context-aware matching

### Policy Engine
- KDPA compliance checking
- Custom policy evaluation
- Risk assessment
- Audit logging

### Content Transform
- PII redaction/masking
- Text pseudonymization
- Data generalization
- Document regeneration

## Edge Functions

### document-upload
Handles file uploads from frontend, validates, and stores in MinIO.

### process-document
Orchestrates the processing pipeline, coordinating between services.

### webhook-handler
Receives events from external services for async processing.

## Database Schema

### user_profiles
```sql
- id (UUID, PK)
- full_name (text)
- company_name (text)
- role ('reviewer' | 'admin')
- created_at, updated_at
```

### documents
```sql
- id (UUID, PK)
- user_id (UUID, FK)
- file_name (text)
- file_size (bigint)
- status ('processing' | 'completed' | 'failed')
- created_at, updated_at
```

### processing_jobs
```sql
- id (UUID, PK)
- document_id (UUID, FK)
- job_type (text)
- status (text)
- created_at
```

## Security

- **Authentication**: Supabase Auth with email/password
- **Authorization**: Row-Level Security (RLS) policies
- **Data Protection**: Encryption at rest and in transit
- **API Security**: JWT token validation
- **Audit Logging**: All operations logged with timestamps
- **PII Handling**: Secure redaction and masking

## API Endpoints

### Documents
- `POST /documents/upload` - Upload a new document
- `GET /documents/{id}` - Retrieve document details
- `GET /documents` - List user's documents

### Processing Jobs
- `POST /jobs/{id}/process` - Start processing
- `GET /jobs/{id}/status` - Check job status
- `GET /jobs` - List jobs

### Results
- `GET /results/{id}` - Get processing results
- `GET /results/{id}/report` - Download compliance report

## Environment Variables

### Frontend (.env)
```
VITE_SUPABASE_URL          # Supabase project URL
VITE_SUPABASE_ANON_KEY     # Supabase anonymous key
```

### Backend (.env)
```
DATABASE_URL               # PostgreSQL connection
MINIO_ENDPOINT            # MinIO server
MINIO_ACCESS_KEY          # MinIO credentials
MINIO_SECRET_KEY
REDIS_URL                 # Redis connection
SUPABASE_URL              # Supabase URL for backend
SUPABASE_SERVICE_ROLE_KEY # Service role key
```

## Development Workflow

### 1. Feature Development
```bash
# Frontend changes
npm run dev
npm run typecheck  # Verify types
npm run lint       # Check code style

# Backend changes
cd backend
python -m api.main  # Start API
```

### 2. Database Changes
```bash
# Create migration
cd supabase
supabase migration new feature_name

# Edit migration file in migrations/
# Apply locally: supabase db push
# Deploy: handled automatically
```

### 3. Testing
```bash
# Frontend
npm run build  # Verify production build

# Backend
pytest  # Run tests (when added)
```

## Deployment

### Frontend
```bash
npm run build
# Deploy dist/ folder to hosting (Vercel, Netlify, etc.)
```

### Backend
- Deploy services to container platform (Kubernetes, ECS, etc.)
- Edge functions deployed automatically via Supabase CLI

### Database
- Migrations applied automatically on deployment

## Monitoring & Logging

- **Frontend**: Browser console + error tracking service (to be configured)
- **Backend**: Python logging + Prometheus metrics
- **Database**: Supabase dashboard monitoring
- **Logs**: Centralized via Loki (optional)

## Common Tasks

### Add a New Page
1. Create component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation if needed

### Add Database Table
1. Create migration in `supabase/migrations/`
2. Update types in `src/types/`
3. Add RLS policies

### Add Backend Service
1. Create module in `backend/services/`
2. Implement async processing
3. Add API endpoint

## Troubleshooting

**Port Already in Use**
```bash
# Frontend (Vite uses 5173)
npm run dev -- --port 3000

# Backend (FastAPI uses 8000)
python -m api.main --port 8001
```

**Database Connection Failed**
- Verify `.env` DATABASE_URL is correct
- Check PostgreSQL is running
- Verify network connectivity to Supabase

**Authentication Issues**
- Clear browser localStorage
- Verify Supabase credentials in `.env`
- Check CORS configuration

## Performance Considerations

- Large documents processed asynchronously with job queue
- Results cached for 24 hours
- Database indexes on frequently queried columns
- Frontend lazy loading of routes
- Backend service scaling via container orchestration

## Security Checklist

- [ ] Change default admin credentials
- [ ] Enable MFA for admin accounts
- [ ] Review and restrict RLS policies
- [ ] Set up audit logging
- [ ] Configure firewall rules
- [ ] Use HTTPS in production
- [ ] Rotate API keys regularly
- [ ] Monitor access logs

## Contributing

1. Create feature branch: `git checkout -b feature/description`
2. Make changes and commit: `git commit -m "Description"`
3. Push to branch: `git push origin feature/description`
4. Create Pull Request

## Support & Feedback

For issues, questions, or feature requests, please open an issue on the project repository.

## License

Proprietary - All rights reserved

## Next Steps

1. **Frontend**: Implement document upload UI with file preview
2. **Backend**: Implement document parsing and OCR
3. **Integration**: Connect frontend to backend APIs
4. **Testing**: Add comprehensive test coverage
5. **Deployment**: Set up CI/CD pipeline
6. **Monitoring**: Configure alerts and dashboards

---

**Version**: 0.1.0
**Last Updated**: 2026-05-19

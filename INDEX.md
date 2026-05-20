# Revela Project Index

## Quick Navigation

### Start Here
1. **[README.md](./README.md)** - Full project documentation and overview
2. **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - 5-minute quick start (READ FIRST!)
3. **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - Folder organization guide

### Reference
- **[ARCHITECTURE_DIAGRAM.txt](./ARCHITECTURE_DIAGRAM.txt)** - Visual system architecture
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - What's been built and what's next
- **[.env.example](./.env.example)** - Environment configuration template

---

## Directory Structure

### Frontend (`/src`)
```
src/
├── App.tsx                 # Main router component
├── main.tsx               # Entry point
├── index.css              # Tailwind CSS
├── vite-env.d.ts         # Vite types
├── context/
│   └── AuthContext.tsx    # Authentication state
├── lib/
│   └── supabase.ts        # Supabase client
├── pages/
│   ├── Landing.tsx        # Home/marketing page
│   ├── SignUp.tsx         # User registration
│   ├── SignIn.tsx         # User login
│   └── Dashboard.tsx      # Main application
└── types/
    └── index.ts           # TypeScript definitions
```

### Backend (`/backend`)
```
backend/
├── README.md              # Backend documentation
├── requirements.txt       # Python dependencies
├── api/
│   ├── __init__.py
│   └── main.py           # FastAPI application
└── services/
    ├── __init__.py
    ├── document_processor/main.py
    ├── pii_detection/main.py
    ├── policy_engine/main.py
    └── content_transform/main.py
```

### Supabase (`/supabase`)
```
supabase/
├── functions/
│   ├── document-upload/index.ts      # File upload handler
│   ├── process-document/index.ts     # Processing orchestrator
│   └── webhook-handler/index.ts      # External webhooks
└── migrations/                        # Database schema
```

### Configuration
```
Project Root
├── package.json            # Frontend dependencies
├── tsconfig.app.json      # TypeScript config
├── tailwind.config.js     # Tailwind CSS config
├── vite.config.ts         # Vite bundler config
├── eslint.config.js       # ESLint rules
└── postcss.config.js      # PostCSS config
```

### Documentation
```
Project Root
├── README.md                          # Full docs
├── SETUP_GUIDE.md                    # Quick start
├── PROJECT_STRUCTURE.md              # Folder guide
├── ARCHITECTURE_DIAGRAM.txt          # Visual reference
├── IMPLEMENTATION_SUMMARY.md         # Status & next steps
├── INDEX.md                          # This file
└── .env.example                      # Config template
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- Supabase account

### 5-Minute Setup
```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your Supabase credentials

# 3. Start development
npm run dev

# 4. Open browser
# http://localhost:5173
```

For detailed setup, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)

---

## Development Commands

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run typecheck    # TypeScript validation
npm run lint         # ESLint check
npm run preview      # Preview production build
```

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m api.main
```

---

## File Reference

### Authentication Flow
- `src/context/AuthContext.tsx` - State management
- `src/lib/supabase.ts` - Supabase client
- `src/pages/SignUp.tsx` - Registration
- `src/pages/SignIn.tsx` - Login

### UI Components
- `src/pages/Landing.tsx` - Marketing page
- `src/pages/Dashboard.tsx` - Main app
- `src/App.tsx` - Router setup
- `src/types/index.ts` - Type definitions

### Backend Services
- `backend/api/main.py` - FastAPI server
- `backend/services/document_processor/main.py` - Document parsing
- `backend/services/pii_detection/main.py` - PII detection
- `backend/services/policy_engine/main.py` - Compliance rules
- `backend/services/content_transform/main.py` - Redaction

### Database
- `supabase/migrations/001_create_initial_schema` - Schema setup
- Tables: `user_profiles`, `documents`, `processing_jobs`

### Edge Functions
- `supabase/functions/document-upload/index.ts` - Upload handler
- `supabase/functions/process-document/index.ts` - Processing
- `supabase/functions/webhook-handler/index.ts` - Webhooks

---

## Key Features

### Implemented
- User authentication (sign up/sign in)
- Protected dashboard
- Document management UI
- Responsive design
- Type-safe code
- Database schema with RLS
- Edge functions deployed

### Ready for Implementation
- Document upload
- Document processing
- PII detection
- Policy engine
- Results display
- Compliance reports

---

## Documentation Links

### Project Docs
- [README.md](./README.md) - Complete documentation
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Getting started
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Architecture
- [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Status
- [backend/README.md](./backend/README.md) - Backend guide

### Technology Docs
- [React Documentation](https://react.dev)
- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs)

---

## Project Status

| Component | Status | Details |
|-----------|--------|---------|
| Frontend | ✓ Complete | React + TypeScript + Tailwind |
| Backend | ✓ Structured | FastAPI services ready for development |
| Database | ✓ Configured | PostgreSQL with RLS enabled |
| Auth | ✓ Working | Email/password via Supabase |
| Build | ✓ Passing | Production build successful |
| Docs | ✓ Complete | 6 markdown files + diagrams |

---

## Next Steps

1. **Phase 1**: Implement document upload
2. **Phase 2**: Build backend services
3. **Phase 3**: Add processing pipeline
4. **Phase 4**: Deploy to production

See [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) for detailed roadmap

---

## Support

### Troubleshooting
See [SETUP_GUIDE.md - Common Issues](./SETUP_GUIDE.md#common-issues--solutions)

### Project Info
- **Version**: 0.1.0
- **Status**: Production-ready frontend
- **Last Updated**: 2026-05-19

---

## Quick Links

| Link | Purpose |
|------|---------|
| [Landing Page Code](./src/pages/Landing.tsx) | Marketing page |
| [Auth Context](./src/context/AuthContext.tsx) | State management |
| [Dashboard](./src/pages/Dashboard.tsx) | Main application |
| [API Server](./backend/api/main.py) | FastAPI setup |
| [Database Schema](./supabase/migrations/) | Tables and RLS |

---

**Ready to start? Read [SETUP_GUIDE.md](./SETUP_GUIDE.md) first!**

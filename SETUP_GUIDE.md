# Revela Setup Guide

## Quick Start (5 minutes)

### 1. Clone Repository
```bash
git clone <your-repo>
cd project
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anonymous-key
```

Get these from your Supabase dashboard:
- Go to Settings → API
- Copy Project URL and anon key

### 4. Start Development Server
```bash
npm run dev
```

Open http://localhost:5173 in your browser.

---

## Detailed Setup

### Frontend Setup

#### Requirements
- Node.js 18+
- npm or yarn

#### Installation
```bash
cd project
npm install
```

#### Environment Variables
Create `.env` file in project root:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

#### Development
```bash
npm run dev
```

Access at: http://localhost:5173

#### Type Checking
```bash
npm run typecheck
```

#### Production Build
```bash
npm run build
npm run preview  # Preview production build locally
```

---

### Backend Setup

#### Requirements
- Python 3.9+
- pip or poetry

#### Installation
```bash
cd backend
python -m venv venv

# On Windows:
# venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

#### Configuration
Create `backend/.env`:
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/revela

# MinIO (Object Storage)
MINIO_ENDPOINT=localhost:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin

# Redis
REDIS_URL=redis://localhost:6379

# Supabase (for backend)
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_key
```

#### Running Services

**API Server**
```bash
cd backend
source venv/bin/activate
python -m api.main
```
API available at: http://localhost:8000
Docs at: http://localhost:8000/docs

**Document Processor**
```bash
python -m services.document_processor.main
```

**PII Detection**
```bash
python -m services.pii_detection.main
```

**Policy Engine**
```bash
python -m services.policy_engine.main
```

---

### Database Setup

#### Supabase (Already Configured)
The Supabase database comes pre-configured with:
- User authentication
- Document tables
- Processing jobs
- Row-Level Security policies
- All migrations applied

No manual setup needed!

#### Verify Database
```bash
# Test connection from Supabase dashboard
Settings → Database → Connection pooling
```

---

## Project Structure

```
project/
├── src/
│   ├── App.tsx                 # Main router
│   ├── main.tsx               # Entry point
│   ├── context/
│   │   └── AuthContext.tsx    # Authentication state
│   ├── lib/
│   │   └── supabase.ts        # Supabase client
│   ├── pages/
│   │   ├── Landing.tsx        # Home page
│   │   ├── SignUp.tsx         # Registration
│   │   ├── SignIn.tsx         # Login
│   │   └── Dashboard.tsx      # Main app
│   └── types/
│       └── index.ts           # TypeScript types
├── backend/
│   ├── api/
│   │   └── main.py            # FastAPI app
│   ├── services/
│   │   ├── document_processor/
│   │   ├── pii_detection/
│   │   ├── policy_engine/
│   │   └── content_transform/
│   └── requirements.txt
├── supabase/
│   ├── functions/
│   │   ├── document-upload/
│   │   ├── process-document/
│   │   └── webhook-handler/
│   └── migrations/
├── .env.example               # Environment template
├── README.md                  # Full documentation
└── SETUP_GUIDE.md            # This file
```

---

## Common Issues & Solutions

### Issue: "Cannot find module 'react-router-dom'"
**Solution:**
```bash
npm install
npm run build
```

### Issue: TypeScript errors
**Solution:**
```bash
npm run typecheck
# Fix errors shown, then:
npm run build
```

### Issue: Supabase connection fails
**Solution:**
1. Check `.env` file has correct URL and key
2. Verify Supabase project is active
3. Check network connectivity
4. Try signing up with new account

### Issue: Port 5173 already in use (Frontend)
**Solution:**
```bash
npm run dev -- --port 3000
```

### Issue: Port 8000 already in use (Backend)
**Solution:**
```bash
python -m api.main --port 8001
```

---

## Development Workflow

### Making Frontend Changes
1. Edit files in `src/`
2. Changes auto-reload in browser
3. Check console for errors
4. Build: `npm run build`

### Making Backend Changes
1. Edit files in `backend/services/` or `backend/api/`
2. Restart service: `python -m service.name`
3. Test with API docs: http://localhost:8000/docs

### Database Changes
1. Create migration file in `supabase/migrations/`
2. Write SQL in migration
3. Apply: `supabase db push`
4. Update types in `src/types/index.ts`

---

## Testing

### Frontend Build
```bash
npm run build
npm run preview  # Test production build
```

### TypeScript Checking
```bash
npm run typecheck
```

### ESLint
```bash
npm run lint
```

---

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] Frontend builds successfully
- [ ] Backend services running
- [ ] Authentication working
- [ ] Database connections stable
- [ ] CORS configured
- [ ] Security policies reviewed

---

## Performance Tips

- Keep frontend bundle size small
- Use lazy loading for routes
- Cache API responses
- Index frequently queried database columns
- Monitor backend service performance
- Use Redis for session caching

---

## Security Best Practices

- Never commit `.env` files
- Rotate secrets regularly
- Use HTTPS in production
- Enable RLS on all tables
- Validate all user input
- Audit access logs
- Use strong passwords
- Enable MFA for accounts

---

## Getting Help

1. Check README.md for detailed docs
2. Review error messages carefully
3. Check Supabase dashboard
4. Review browser console
5. Check backend logs
6. Open an issue with:
   - Error message
   - Steps to reproduce
   - Environment info

---

## Next Steps After Setup

1. **Create Test Account**
   - Go to http://localhost:5173/signup
   - Create account with test email
   - Verify login works

2. **Explore Dashboard**
   - Navigate to dashboard after login
   - Review UI/UX
   - Test document upload flow

3. **Start Development**
   - Implement document upload
   - Connect to backend
   - Implement processing pipeline

4. **Add Features**
   - Expand frontend pages
   - Implement backend services
   - Add more edge functions

---

**Version:** 0.1.0
**Last Updated:** 2026-05-19

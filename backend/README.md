# Backend Services

This directory contains backend services for the Revela document processing platform.

## Services

### 1. API Server (FastAPI)
- **Location**: `api/`
- **Purpose**: Core API and workflow management
- **Technologies**: FastAPI, Python
- **Responsibilities**:
  - Document upload and validation
  - Workflow orchestration
  - Policy engine integration
  - Job status tracking

### 2. Document Processing Service
- **Location**: `services/document_processor/`
- **Purpose**: Document ingestion and OCR
- **Technologies**: Python, PyPDF2, OCRTechnology (Tesseract)
- **Responsibilities**:
  - File validation (type, size, integrity)
  - PDF/document parsing
  - Text extraction with OCR
  - Metadata extraction

### 3. PII Detection Service
- **Location**: `services/pii_detection/`
- **Purpose**: Sensitive data identification
- **Technologies**: Python, spaCy, Regex patterns
- **Responsibilities**:
  - PII pattern matching (SSN, credit cards, emails)
  - Named entity recognition
  - Context-aware detection
  - Confidence scoring

### 4. Policy Engine
- **Location**: `services/policy_engine/`
- **Purpose**: Apply compliance rules and KDPA standards
- **Technologies**: Python, Rule engine
- **Responsibilities**:
  - Policy rule evaluation
  - KDPA compliance checking
  - Custom policy support
  - Decision logging

### 5. Content Transform Service
- **Location**: `services/content_transform/`
- **Purpose**: Redaction and content manipulation
- **Technologies**: Python
- **Responsibilities**:
  - PII redaction/masking
  - Content pseudonymization
  - Generalization
  - Document regeneration

### 6. Edge Functions
- **Location**: `../supabase/functions/`
- **Purpose**: Serverless functions on Supabase
- **Technologies**: Deno/TypeScript
- **Responsibilities**:
  - Webhook handlers
  - API integrations
  - Real-time notifications
  - Authentication hooks

## Environment Setup

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

## Running Services

```bash
# Start API server
python -m api.main

# Run document processor
python -m services.document_processor.main

# Start PII detection service
python -m services.pii_detection.main

# Run policy engine
python -m services.policy_engine.main
```

## Database

- PostgreSQL database via Supabase
- Migrations: `supabase/migrations/`
- Schema: Documents, Jobs, Policies, Audit logs

## External Integrations

- **MinIO**: Object storage for documents
- **Redis**: Queue management
- **Prometheus**: Monitoring
- **Loki**: Logging
- **Grafana**: Dashboards

## API Documentation

API docs will be available at `/docs` when the API server is running.

## Security

- All services use mTLS for inter-service communication
- API authentication via JWT tokens
- Row-Level Security (RLS) on database tables
- Input validation and sanitization
- Audit logging for all operations

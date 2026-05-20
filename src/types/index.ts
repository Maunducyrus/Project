export interface UserProfile {
  id: string;
  full_name: string | null;
  company_name: string | null;
  role: 'reviewer' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  user_id: string;
  file_name: string;
  file_size: number;
  status: 'processing' | 'completed' | 'failed';
  created_at: string;
  updated_at: string;
}

export interface ProcessingJob {
  id: string;
  document_id: string;
  job_type: 'ingestion' | 'validation' | 'ocr' | 'pii_detection' | 'policy_engine' | 'transform';
  status: 'pending' | 'running' | 'completed' | 'failed';
  created_at: string;
}

export interface AuthUser {
  id: string;
  email: string;
}

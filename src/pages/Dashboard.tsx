import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { Document } from '../types';
import { Upload, LogOut, File, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export function Dashboard() {
  const { user, profile, signOut, loading: authLoading } = useAuth();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/signin');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchDocuments();
    }
  }, [user]);

  const fetchDocuments = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDocuments(data || []);
    } catch (err) {
      console.error('Failed to fetch documents:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (err) {
      console.error('Sign out failed:', err);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement> | React.DragEvent<HTMLDivElement>) => {
    if (!user) {
      setUploadError('You must be logged in to upload documents');
      return;
    }

    let files: FileList | null = null;

    if (event.type === 'change') {
      files = (event as React.ChangeEvent<HTMLInputElement>).target.files;
    } else if (event.type === 'drop') {
      event.preventDefault();
      files = (event as React.DragEvent<HTMLDivElement>).dataTransfer.files;
    }

    if (!files || files.length === 0) {
      return;
    }

    setUploading(true);
    setUploadError('');

    try {
      // Ensure user profile exists (in case it wasn't created during signup)
      const { data: existingProfile } = await supabase
        .from('user_profiles')
        .select('id')
        .eq('id', user.id)
        .maybeSingle();

      if (!existingProfile) {
        console.log('Creating missing user profile...');
        const { error: profileError } = await supabase
          .from('user_profiles')
          .insert({
            id: user.id,
            full_name: user.email || 'User',
            company_name: 'Company',
            role: 'reviewer',
          });

        if (profileError) {
          console.error('Error creating user profile:', profileError);
          setUploadError('Failed to initialize user profile. Please refresh the page.');
          return;
        }
      }

      // Process each file
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Validate file
        if (!file.type.includes('pdf') && !file.type.includes('document') && !file.type.includes('word')) {
          setUploadError(`${file.name} is not a supported file type. Please upload PDF, DOC, or DOCX files.`);
          continue;
        }

        if (file.size > 50 * 1024 * 1024) {
          setUploadError(`${file.name} is too large. Maximum file size is 50MB.`);
          continue;
        }

        console.log(`Uploading file: ${file.name}`);

        // Create document record in database
        const { data: docData, error: docError } = await supabase
          .from('documents')
          .insert({
            user_id: user.id,
            file_name: file.name,
            file_size: file.size,
            status: 'processing',
          })
          .select()
          .single();

        if (docError) {
          console.error('Error creating document record:', docError);
          setUploadError(`Failed to upload ${file.name}: ${docError.message}`);
          continue;
        }

        console.log('Document record created:', docData);

        // Create processing jobs for each stage
        const jobTypes = ['ingestion', 'validation', 'ocr', 'pii_detection', 'policy_engine', 'transform'];

        for (const jobType of jobTypes) {
          const { error: jobError } = await supabase
            .from('processing_jobs')
            .insert({
              document_id: docData.id,
              job_type: jobType,
              status: 'pending',
            });

          if (jobError) {
            console.error(`Error creating job ${jobType}:`, jobError);
          }
        }

        console.log(`File ${file.name} uploaded successfully`);
      }

      // Refresh document list
      await fetchDocuments();
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Upload failed';
      console.error('Upload error:', err);
      setUploadError(errorMsg);
    } finally {
      setUploading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'processing':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'failed':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5" />;
      case 'processing':
        return <Clock className="h-5 w-5 animate-spin" />;
      case 'failed':
        return <AlertCircle className="h-5 w-5" />;
      default:
        return <File className="h-5 w-5" />;
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Revela</h1>
            <p className="text-sm text-slate-600">Document Intelligence Platform</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">{profile?.full_name}</p>
              <p className="text-xs text-slate-600">{profile?.company_name}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Upload Section */}
        <div className="mb-12">
          <div
            onDragOver={handleDragOver}
            onDrop={handleFileUpload}
            className="bg-white rounded-xl shadow-sm border-2 border-dashed border-slate-300 p-12 text-center hover:border-slate-400 transition-colors cursor-pointer"
          >
            <Upload className={`h-12 w-12 mx-auto mb-4 ${uploading ? 'animate-pulse text-slate-600' : 'text-slate-400'}`} />
            <h2 className="text-xl font-semibold text-slate-900 mb-2">Upload Documents</h2>
            <p className="text-slate-600 mb-6">
              Drag and drop your files here or click to browse
            </p>
            {uploading ? (
              <button disabled className="bg-slate-400 text-white px-6 py-2 rounded-lg font-medium cursor-not-allowed">
                Uploading...
              </button>
            ) : (
              <>
                <label className="inline-block">
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <span className="bg-slate-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors inline-block cursor-pointer">
                    Select Files
                  </span>
                </label>
              </>
            )}
            {uploadError && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {uploadError}
              </div>
            )}
          </div>
        </div>

        {/* Documents Section */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Recent Documents</h3>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-600">Loading documents...</p>
            </div>
          ) : documents.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center">
              <File className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-600">No documents yet. Upload your first document to get started.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <File className="h-10 w-10 text-slate-400 mt-1" />
                      <div>
                        <h4 className="font-semibold text-slate-900">{doc.file_name}</h4>
                        <p className="text-sm text-slate-600">
                          {(doc.file_size / 1024 / 1024).toFixed(2)} MB • Uploaded{' '}
                          {new Date(doc.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${getStatusColor(doc.status)}`}>
                      {getStatusIcon(doc.status)}
                      <span className="text-sm font-medium capitalize">{doc.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

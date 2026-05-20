import { Link } from 'react-router-dom';
import { FileText, Shield, Zap, BarChart3, ArrowRight } from 'lucide-react';

export function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Revela</h1>
          <div className="space-x-4">
            <Link
              to="/signin"
              className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="bg-slate-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6">
            Intelligent Document Processing
          </h2>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            Revela uses advanced document intelligence to automate compliance reviews,
            detect sensitive information, and transform unstructured data into actionable insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="bg-slate-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
            >
              Start Free Trial <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/signin"
              className="border border-slate-300 text-slate-900 px-8 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">Core Features</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: FileText,
                title: 'Document Upload',
                description: 'Easily upload and process documents at scale',
              },
              {
                icon: Shield,
                title: 'PII Detection',
                description: 'Automatically identify and mask sensitive information',
              },
              {
                icon: Zap,
                title: 'Policy Engine',
                description: 'Apply custom policies with KDPA compliance',
              },
              {
                icon: BarChart3,
                title: 'Analytics',
                description: 'Track processing metrics and compliance insights',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <feature.icon className="h-10 w-10 text-slate-900 mb-4" />
                <h4 className="font-semibold text-slate-900 mb-2">{feature.title}</h4>
                <p className="text-slate-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center">Processing Pipeline</h3>
          <div className="bg-slate-50 rounded-xl p-8">
            <div className="space-y-4">
              {[
                '1. Upload and validate file integrity',
                '2. Parse document content with OCR',
                '3. Detect PII and sensitive data',
                '4. Apply policy engine rules',
                '5. Transform and redact content',
                '6. Generate compliance report',
              ].map((step, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 bg-white rounded-lg">
                  <div className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold text-sm">
                    {idx + 1}
                  </div>
                  <p className="text-slate-700 font-medium">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">Ready to streamline compliance?</h3>
          <p className="text-lg text-slate-200 mb-8">
            Join organizations using Revela for intelligent document processing
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-slate-900 px-8 py-3 rounded-lg font-medium hover:bg-slate-100 transition-colors"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-sm">
          <p>&copy; 2026 Revela. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

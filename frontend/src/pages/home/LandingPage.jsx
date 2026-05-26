import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#121212] text-white font-sans">
      <nav className="flex justify-between items-center px-10 py-6 border-b border-white/5 bg-[#121212]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-tighter">
          CLINICAL<span className="text-[#FE5D26]">CURATOR</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a href="#features" className="hover:text-[#FE5D26] transition-colors">Features</a>
          <a href="#architecture" className="hover:text-[#FE5D26] transition-colors">Architecture</a>
          <a href="#api" className="hover:text-[#FE5D26] transition-colors">API</a>
        </div>
        <Link
          to="/login"
          className="bg-[#FE5D26] hover:bg-[#e45222] px-6 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-[#FE5D26]/20 cursor-pointer inline-block"
        >
          Login
        </Link>
      </nav>

      <header className="px-10 py-24 max-w-7xl mx-auto text-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-[#FE5D26]/30 bg-[#FE5D26]/10 text-[#FE5D26] text-xs font-bold tracking-widest uppercase">
          AI-Powered Medical Diagnosis
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight leading-[1.1]">
          Precision Analytics for <br />
          <span className="text-gray-400">Modern Pulmonology.</span>
        </h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Clinical Curator bridges the gap between raw CT data and actionable medical insights using advanced Python AI engines and a robust Laravel backbone.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all">
            Get Started
          </button>
          <button className="bg-[#1e1e1e] border border-white/10 px-8 py-4 rounded-xl font-bold hover:bg-[#262626] transition-all">
            View Documentation
          </button>
        </div>
      </header>

      <section id="features" className="px-10 py-20 bg-[#181818]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-[#1e1e1e] rounded-3xl border border-white/5">
            <div className="w-12 h-12 bg-[#FE5D26]/10 rounded-2xl flex items-center justify-center mb-6 text-[#FE5D26]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">AI Engine</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Utilizing Python's SimpleITK and NumPy for high-precision lung nodule analysis and confidence mapping.
            </p>
          </div>

          <div className="p-8 bg-[#1e1e1e] rounded-3xl border border-white/5">
            <div className="w-12 h-12 bg-[#FE5D26]/10 rounded-2xl flex items-center justify-center mb-6 text-[#FE5D26]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">CT Processing</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Real-time CT scan processing with volumetric growth tracking and anatomical mapping.
            </p>
          </div>

          <div className="p-8 bg-[#1e1e1e] rounded-3xl border border-white/5">
            <div className="w-12 h-12 bg-[#FE5D26]/10 rounded-2xl flex items-center justify-center mb-6 text-[#FE5D26]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Secure Backend</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Robust Laravel infrastructure ensuring HIPAA-compliant data handling and secure medical records.
            </p>
          </div>
        </div>
      </section>

      <section id="architecture" className="px-10 py-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6">Built on a <span className="text-[#FE5D26]">Client-Server</span> Foundation</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-[#FE5D26] font-bold">01.</div>
                <div>
                  <h4 className="font-bold">React Frontend</h4>
                  <p className="text-gray-500 text-sm">Interfețe reactive (SPA) pentru vizualizare dashboard medical fără reîncărcare.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-[#FE5D26] font-bold">02.</div>
                <div>
                  <h4 className="font-bold">Laravel Orchestrator</h4>
                  <p className="text-gray-500 text-sm">Gestiunea bazei de date (Eloquent ORM) și securitate robustă (CSRF).</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-[#FE5D26] font-bold">03.</div>
                <div>
                  <h4 className="font-bold">PostgreSQL Data Tier</h4>
                  <p className="text-gray-500 text-sm">Structură relațională perfectă pentru modelul Medic-Pacient-Scanare.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-[#1e1e1e] p-2 rounded-3xl border border-white/10 shadow-2xl">
            <div className="bg-[#121212] rounded-2xl p-8 border border-white/5">
              <pre className="text-xs text-[#FE5D26] font-mono">
                {`// Clinical Curator AI Engine
                  {
                    "nodule_analysis": {
                      "id": "A-1",
                      "confidence": "99.2%",
                      "thickness": "1.2mm",
                      "status": "Processing"
                    }
                  }`
                }
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-10 py-12 border-t border-white/5 text-center text-gray-600 text-sm">
        <p>&copy; 2026 Clinical Curator - Proiect PWEB. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
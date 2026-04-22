import React from 'react';
import { ArrowRight, FileText, Sparkles, Layout, Download } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-base">
      <nav className="container flex justify-between items-center" style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <div className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          <span className="font-bold text-xl" style={{ fontFamily: 'var(--font-display)' }}>BrAInova Resumes</span>
        </div>
        <div className="flex gap-4">
          <button onClick={onStart} className="btn btn-primary">
            Get Started
          </button>
        </div>
      </nav>

      <main className="container" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
        <div className="flex flex-col items-center text-center animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'var(--bg-surface)', borderRadius: '2rem', border: '1px solid var(--border-color)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            <span className="text-gradient font-medium">✨ Professional Resume & Portfolio Builder</span>
          </div>
          
          <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
            Build a Professional <span className="text-gradient">Resume & Portfolio</span> in Minutes.
          </h1>
          
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '600px' }}>
            Just fill out a simple plain-English form and let our intelligent engine auto-generate a stunning PDF resume and a personal portfolio website.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={onStart} className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem', background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', border: 'none', boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)' }}>
              Create Your Portfolio <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '6rem' }}>
          <FeatureCard 
            icon={<FileText size={24} className="text-primary" />}
            title="Smart Output"
            description="Turn basic form inputs into beautifully formatted, ATS-friendly professional resumes instantly."
          />
          <FeatureCard 
            icon={<Layout size={24} className="text-secondary" />}
            title="Portfolio Generation"
            description="Simultaneously create a stunning, responsive portfolio website from the same information."
          />
          <FeatureCard 
            icon={<Download size={24} className="text-primary" />}
            title="1-Click PDF Export"
            description="Preview and download your resume as a high-quality PDF ready for job applications."
          />
        </div>
      </main>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="glass-panel" style={{ padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
    <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'var(--bg-surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
      {icon}
    </div>
    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-muted)' }}>{description}</p>
  </div>
);

export default LandingPage;

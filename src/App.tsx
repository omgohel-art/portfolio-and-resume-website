import { useState } from 'react';
import LandingPage from './components/LandingPage';
import FormBuilder from './components/FormBuilder';
import ResumePreview from './components/ResumePreview.tsx';
import Portfolio from './components/Portfolio';
import { initialResumeData, type ResumeData } from './types';
import './index.css';

function App() {
  const [view, setView] = useState<'landing' | 'form' | 'preview' | 'portfolio'>('landing');
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);

  const navigateTo = (newView: 'landing' | 'form' | 'preview' | 'portfolio') => {
    setView(newView);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app-container">
      {view === 'landing' && <LandingPage onStart={() => navigateTo('form')} />}

      {view === 'form' && (
        <FormBuilder 
          data={resumeData} 
          setData={setResumeData} 
          onFinish={() => navigateTo('preview')}
          onViewPortfolio={() => navigateTo('portfolio')}
        />
      )}
      
      {view === 'preview' && (
        <ResumePreview 
          data={resumeData} 
          onEdit={() => navigateTo('form')}
          onViewPortfolio={() => navigateTo('portfolio')}
        />
      )}
      
      {view === 'portfolio' && (
        <Portfolio 
          data={resumeData} 
          onEdit={() => navigateTo('form')}
          onViewResume={() => navigateTo('preview')}
        />
      )}
    </div>
  );
}

export default App;

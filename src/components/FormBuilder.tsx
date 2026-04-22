import React, { useState } from 'react';
import type { ResumeData } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { ChevronRight, ChevronLeft, Check, Plus, Trash2 } from 'lucide-react';

interface FormBuilderProps {
  data: ResumeData;
  setData: React.Dispatch<React.SetStateAction<ResumeData>>;
  onFinish: () => void;
  onViewPortfolio: () => void;
}

const STEPS = ['Personal', 'About & Skills', 'Experience', 'Education', 'Projects', 'Certifications'];

const FormBuilder: React.FC<FormBuilderProps> = ({ data, setData, onFinish, onViewPortfolio }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleListChange = (listName: keyof typeof data, id: string, field: string, value: string) => {
    const list = data[listName] as any[];
    const updatedList = list.map(item => item.id === id ? { ...item, [field]: value } : item);
    setData({ ...data, [listName]: updatedList });
  };

  const addItem = (listName: keyof typeof data, emptyObject: any) => {
    const list = data[listName] as any[];
    setData({ ...data, [listName]: [...list, { ...emptyObject, id: uuidv4() }] });
  };

  const removeItem = (listName: keyof typeof data, id: string) => {
    const list = data[listName] as any[];
    setData({ ...data, [listName]: list.filter(item => item.id !== id) });
  };

  return (
    <div className="container min-h-screen flex flex-col pt-8 pb-16">
      <div className="flex justify-between items-center mb-8">
        <h2 style={{ fontSize: '1.5rem' }}>AI Profile Builder</h2>
        <div className="flex gap-4">
          <button onClick={onViewPortfolio} className="btn btn-secondary">Preview Portfolio</button>
          <button onClick={onFinish} className="btn btn-primary">Generate Resume</button>
        </div>
      </div>

      <div className="stepper">
        {STEPS.map((step, idx) => (
          <React.Fragment key={step}>
            <div className={`step-item ${idx === currentStep ? 'active' : ''} ${idx < currentStep ? 'completed' : ''}`}>
              <div className="step-circle">
                {idx < currentStep ? <Check size={14} /> : idx + 1}
              </div>
              <span className="hidden md:inline">{step}</span>
            </div>
            {idx < STEPS.length - 1 && <div className="step-line" />}
          </React.Fragment>
        ))}
      </div>

      <div className="glass-panel" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        {currentStep === 0 && (
          <div className="animate-fade-in">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Personal Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label>Full Name</label>
                <input type="text" className="form-input" name="fullName" value={data.fullName} onChange={handleChange} placeholder="e.g. John Doe" />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label>Job Title</label>
                <input type="text" className="form-input" name="jobTitle" value={data.jobTitle} onChange={handleChange} placeholder="e.g. Senior Frontend Developer" />
              </div>
              <div className="form-group">
                <label>Email ID</label>
                <input type="email" className="form-input" name="email" value={data.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="text" className="form-input" name="phone" value={data.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" className="form-input" name="location" value={data.location} onChange={handleChange} placeholder="e.g. New York, USA" />
              </div>
              <div className="form-group">
                <label>Website / LinkedIn</label>
                <input type="text" className="form-input" name="website" value={data.website} onChange={handleChange} />
              </div>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div className="animate-fade-in">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>About Me & Skills</h3>
            <div className="form-group">
              <label>Professional Summary</label>
              <textarea className="form-textarea" name="about" value={data.about} onChange={handleChange} style={{ minHeight: '150px' }} placeholder="Write a short bio about your professional journey..." />
            </div>
            <div className="form-group">
              <label>Skills (Comma separated)</label>
              <textarea className="form-textarea" name="skills" value={data.skills} onChange={handleChange} placeholder="e.g. React, TypeScript, Node.js, UI/UX Design" />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <h3 style={{ fontSize: '1.25rem' }}>Work Experience</h3>
              <button 
                onClick={() => addItem('experience', { role: '', company: '', duration: '', description: '' })} 
                className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              >
                <Plus size={16} /> Add Experience
              </button>
            </div>
            {data.experience.length === 0 && <p className="text-muted text-center py-8 border border-dashed border-[var(--border-color)] rounded-lg">No experience added yet. Click above to add.</p>}
            
            <div className="flex flex-col gap-6">
              {data.experience.map((exp) => (
                <div key={exp.id} className="relative bg-[var(--bg-surface-hover)] p-4 rounded-lg border border-[var(--border-color)]">
                  <button onClick={() => removeItem('experience', exp.id)} className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--secondary)] transition-colors">
                    <Trash2 size={18} />
                  </button>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label>Role</label>
                      <input type="text" className="form-input" value={exp.role} onChange={(e) => handleListChange('experience', exp.id, 'role', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Company</label>
                      <input type="text" className="form-input" value={exp.company} onChange={(e) => handleListChange('experience', exp.id, 'company', e.target.value)} />
                    </div>
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                      <label>Duration</label>
                      <input type="text" className="form-input" value={exp.duration} onChange={(e) => handleListChange('experience', exp.id, 'duration', e.target.value)} placeholder="e.g. Jan 2020 - Present" />
                    </div>
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                      <label>Description</label>
                      <textarea className="form-textarea" value={exp.description} onChange={(e) => handleListChange('experience', exp.id, 'description', e.target.value)} placeholder="Describe your responsibilities..." />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Similar patterns for Education, Projects, Certifications... */}
        {currentStep === 3 && (
          <div className="animate-fade-in">
             <div className="flex justify-between items-center mb-6">
              <h3 style={{ fontSize: '1.25rem' }}>Education</h3>
              <button 
                onClick={() => addItem('education', { degree: '', institution: '', year: '' })} 
                className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              >
                <Plus size={16} /> Add Education
              </button>
            </div>
            {data.education.length === 0 && <p className="text-center py-8 text-[var(--text-muted)] border border-dashed border-[var(--border-color)] rounded-lg">No education added.</p>}
            <div className="flex flex-col gap-6">
              {data.education.map(edu => (
                <div key={edu.id} className="relative bg-[var(--bg-surface-hover)] p-4 rounded-lg border border-[var(--border-color)]">
                    <button onClick={() => removeItem('education', edu.id)} className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--secondary)]">
                      <Trash2 size={18} />
                    </button>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label>Degree</label>
                        <input className="form-input" value={edu.degree} onChange={(e) => handleListChange('education', edu.id, 'degree', e.target.value)} placeholder="e.g. B.S. Computer Science" />
                      </div>
                      <div className="form-group">
                        <label>Institution</label>
                        <input className="form-input" value={edu.institution} onChange={(e) => handleListChange('education', edu.id, 'institution', e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label>Year</label>
                        <input className="form-input" value={edu.year} onChange={(e) => handleListChange('education', edu.id, 'year', e.target.value)} placeholder="e.g. 2018 - 2022" />
                      </div>
                    </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="animate-fade-in">
             <div className="flex justify-between items-center mb-6">
              <h3 style={{ fontSize: '1.25rem' }}>Projects</h3>
              <button 
                onClick={() => addItem('projects', { title: '', technologies: '', description: '', link: '' })} 
                className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              >
                <Plus size={16} /> Add Project
              </button>
            </div>
            {data.projects.length === 0 && <p className="text-center py-8 text-[var(--text-muted)] border border-dashed border-[var(--border-color)] rounded-lg">No projects added.</p>}
            
            <div className="flex flex-col gap-6">
              {data.projects.map(proj => (
                <div key={proj.id} className="relative bg-[var(--bg-surface-hover)] p-4 rounded-lg border border-[var(--border-color)]">
                  <button onClick={() => removeItem('projects', proj.id)} className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--secondary)]">
                    <Trash2 size={18} />
                  </button>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label>Project Title</label>
                      <input className="form-input" value={proj.title} onChange={(e) => handleListChange('projects', proj.id, 'title', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Link / URL</label>
                      <input className="form-input" value={proj.link} onChange={(e) => handleListChange('projects', proj.id, 'link', e.target.value)} />
                    </div>
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                      <label>Technologies Used</label>
                      <input className="form-input" value={proj.technologies} onChange={(e) => handleListChange('projects', proj.id, 'technologies', e.target.value)} placeholder="e.g. React, Node, MongoDB" />
                    </div>
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                      <label>Description</label>
                      <textarea className="form-textarea" value={proj.description} onChange={(e) => handleListChange('projects', proj.id, 'description', e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="animate-fade-in">
             <div className="flex justify-between items-center mb-6">
              <h3 style={{ fontSize: '1.25rem' }}>Certifications & Achievements</h3>
              <button 
                onClick={() => addItem('certifications', { name: '', issuer: '', year: '', image: '' })} 
                className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              >
                <Plus size={16} /> Add Cert/Achievement
              </button>
            </div>
            {data.certifications.length === 0 && <p className="text-center py-8 text-[var(--text-muted)] border border-dashed border-[var(--border-color)] rounded-lg">No certs added.</p>}
            
            <div className="flex flex-col gap-6">
              {data.certifications.map(cert => (
                <div key={cert.id} className="relative bg-[var(--bg-surface-hover)] p-4 rounded-lg border border-[var(--border-color)]">
                  <button onClick={() => removeItem('certifications', cert.id)} className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--secondary)]">
                     <Trash2 size={18} />
                  </button>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label>Name</label>
                      <input className="form-input" value={cert.name} onChange={(e) => handleListChange('certifications', cert.id, 'name', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Issuer/Organization</label>
                      <input className="form-input" value={cert.issuer} onChange={(e) => handleListChange('certifications', cert.id, 'issuer', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Year</label>
                      <input className="form-input" value={cert.year} onChange={(e) => handleListChange('certifications', cert.id, 'year', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Certificate Image</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        className="form-input" 
                        style={{ padding: '0.5rem' }}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              handleListChange('certifications', cert.id, 'image', reader.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }} 
                      />
                      {cert.image && (
                        <div style={{ marginTop: '0.5rem' }}>
                          <img src={cert.image} alt="Certificate preview" style={{ maxWidth: '200px', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8 pt-4 border-t border-[var(--border-color)]">
          <button 
            onClick={prevStep} 
            disabled={currentStep === 0} 
            className="btn btn-secondary" 
            style={{ opacity: currentStep === 0 ? 0.5 : 1, pointerEvents: currentStep === 0 ? 'none' : 'auto' }}
          >
            <ChevronLeft size={18} /> Back
          </button>
          
          {currentStep === STEPS.length - 1 ? (
             <button onClick={onFinish} className="btn btn-primary" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', border: 'none' }}>
               Preview Resume & Portfolio <Plus size={18} />
             </button>
          ) : (
            <button onClick={nextStep} className="btn btn-primary">
              Next Step <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormBuilder;

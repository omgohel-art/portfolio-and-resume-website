import React, { useRef } from 'react';
import type { ResumeData } from '../types';
import { ArrowLeft, Download, ExternalLink } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface ResumePreviewProps {
  data: ResumeData;
  onEdit: () => void;
  onViewPortfolio: () => void;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, onEdit, onViewPortfolio }) => {
  const resumeRef = useRef<HTMLDivElement>(null);

  const downloadPDF = async () => {
    const element = resumeRef.current;
    if (!element) return;

    const originalBoxShadow = element.style.boxShadow;
    element.style.boxShadow = 'none';

    try {
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${data.fullName || 'Resume'}.pdf`);
    } catch (error) {
      console.error('Failed to export PDF:', error);
    } finally {
      element.style.boxShadow = originalBoxShadow;
    }
  };

  return (
    <div className="container min-h-screen py-8" style={{ padding: '2rem 0' }}>
      <div className="flex justify-between items-center mb-8" style={{ marginBottom: '2rem' }}>
        <button onClick={onEdit} className="btn btn-secondary">
          <ArrowLeft size={18} /> Edit Resume
        </button>
        <div className="flex gap-4">
          <button onClick={onViewPortfolio} className="btn btn-secondary">
             View Portfolio <ExternalLink size={18} />
          </button>
          <button onClick={downloadPDF} className="btn btn-primary">
            <Download size={18} /> Download PDF
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        {/* Actual Resume Container - Designed like a sheet of paper */}
        <div 
          ref={resumeRef}
          style={{ 
            width: '210mm', 
            minHeight: '297mm', 
            padding: '20mm', 
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
            background: 'white',
            color: 'black',
            fontFamily: 'Arial, sans-serif'
          }}
        >
          {/* Header */}
          <div style={{ borderBottom: '2px solid #1f2937', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>{data.fullName || 'Jane Doe'}</h1>
            <p style={{ fontSize: '1.25rem', color: '#4b5563', fontWeight: '500', marginBottom: '0.75rem' }}>{data.jobTitle || 'Software Engineer'}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
              {data.email && <span>{data.email}</span>}
              {data.phone && <span>• {data.phone}</span>}
              {data.location && <span>• {data.location}</span>}
              {data.website && <span>• {data.website}</span>}
            </div>
          </div>

          {/* Body */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
            
            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {data.about && (
                <section>
                  <h2 style={{ fontSize: '1.125rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1f2937', borderBottom: '1px solid #d1d5db', paddingBottom: '0.25rem', marginBottom: '0.75rem' }}>Professional Summary</h2>
                  <p style={{ fontSize: '0.875rem', lineHeight: '1.6', color: '#374151' }}>{data.about}</p>
                </section>
              )}

              {data.experience.length > 0 && (
                <section>
                  <h2 style={{ fontSize: '1.125rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1f2937', borderBottom: '1px solid #d1d5db', paddingBottom: '0.25rem', marginBottom: '1rem' }}>Experience</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {data.experience.map(exp => (
                      <div key={exp.id}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                          <h3 style={{ fontWeight: 'bold', color: '#111827' }}>{exp.role}</h3>
                          <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#6b7280' }}>{exp.duration}</span>
                        </div>
                        <p style={{ fontSize: '0.875rem', fontWeight: '500', color: '#4b5563', marginBottom: '0.5rem' }}>{exp.company}</p>
                        <p style={{ fontSize: '0.875rem', color: '#374151', whiteSpace: 'pre-wrap' }}>{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {data.projects.length > 0 && (
                <section>
                  <h2 style={{ fontSize: '1.125rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1f2937', borderBottom: '1px solid #d1d5db', paddingBottom: '0.25rem', marginBottom: '1rem' }}>Projects</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {data.projects.map(proj => (
                      <div key={proj.id}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                          <h3 style={{ fontWeight: 'bold', color: '#111827' }}>{proj.title}</h3>
                          {proj.link && <a href={proj.link} style={{ fontSize: '0.75rem', color: '#2563eb', textDecoration: 'underline' }}>View Link</a>}
                        </div>
                        <p style={{ fontSize: '0.75rem', fontWeight: '500', color: '#4b5563', marginBottom: '0.5rem' }}>{proj.technologies}</p>
                        <p style={{ fontSize: '0.875rem', color: '#374151' }}>{proj.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {data.skills && (
                <section>
                   <h2 style={{ fontSize: '1.125rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1f2937', borderBottom: '1px solid #d1d5db', paddingBottom: '0.25rem', marginBottom: '0.75rem' }}>Skills</h2>
                   <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                     {data.skills.split(',').map((skill, idx) => (
                       <span key={idx} style={{ background: '#f3f4f6', color: '#1f2937', fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontWeight: '500' }}>{skill.trim()}</span>
                     ))}
                   </div>
                </section>
              )}

              {data.education.length > 0 && (
                <section>
                  <h2 style={{ fontSize: '1.125rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1f2937', borderBottom: '1px solid #d1d5db', paddingBottom: '0.25rem', marginBottom: '0.75rem' }}>Education</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {data.education.map(edu => (
                      <div key={edu.id}>
                        <h3 style={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#111827' }}>{edu.degree}</h3>
                        <p style={{ fontSize: '0.75rem', color: '#4b5563' }}>{edu.institution}</p>
                        <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>{edu.year}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {data.certifications.length > 0 && (
                <section>
                  <h2 style={{ fontSize: '1.125rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1f2937', borderBottom: '1px solid #d1d5db', paddingBottom: '0.25rem', marginBottom: '0.75rem' }}>Certifications</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {data.certifications.map(cert => (
                      <div key={cert.id}>
                        <h3 style={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#111827' }}>{cert.name}</h3>
                        <p style={{ fontSize: '0.75rem', color: '#4b5563' }}>{cert.issuer}</p>
                        <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>{cert.year}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;

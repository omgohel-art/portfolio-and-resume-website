import React from 'react';
import type { ResumeData } from '../types';
import { ExternalLink, Mail, Phone, MapPin, Globe } from 'lucide-react';

interface PortfolioProps {
  data: ResumeData;
  onEdit: () => void;
  onViewResume: () => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ data, onEdit, onViewResume }) => {
  return (
    <div className="portfolio-container min-h-screen bg-base text-main font-sans">
      {/* Navigation */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(9, 9, 11, 0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}>
        <div className="container flex justify-between items-center">
          <div className="font-bold text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            {data.fullName ? `${data.fullName.split(' ')[0]}'s Portfolio` : 'My Portfolio'}
          </div>
          <div className="flex gap-4">
            <button onClick={onEdit} className="btn" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Edit Details</button>
            <button onClick={onViewResume} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>View Resume</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="container" style={{ padding: '8rem 1.5rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="animate-fade-in" style={{ maxWidth: '800px' }}>
          <p className="text-gradient font-bold" style={{ fontSize: '1.25rem', marginBottom: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Hello, I'm</p>
          <h1 style={{ fontSize: '5vw', lineHeight: '1.1', marginBottom: '1.5rem', color: '#fff' }}>{data.fullName || 'Awesome Developer'}</h1>
          <h2 style={{ fontSize: '2rem', color: 'var(--text-muted)', marginBottom: '2rem', fontWeight: '500' }}>{data.jobTitle || 'Building digital experiences that matter.'}</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '3rem', lineHeight: '1.8' }}>
            {data.about || 'Welcome to my professional portfolio. I specialize in turning ideas into beautiful, functional realities.'}
          </p>
          <div className="flex gap-4">
             <a href="#contact" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>Get In Touch</a>
             <a href="#projects" className="btn btn-secondary" style={{ padding: '1rem 2rem' }}>View the work</a>
          </div>
        </div>
      </header>

      {/* Skills Section */}
      {data.skills && (
        <section id="skills" className="container" style={{ padding: '6rem 1.5rem', borderTop: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}><span className="text-gradient">01.</span> My Skills</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {data.skills.split(',').map((skill, index) => (
              <div key={index} className="glass-panel" style={{ padding: '1rem 2rem', fontSize: '1.125rem', fontWeight: '500' }}>
                {skill.trim()}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience Section */}
      {data.experience.length > 0 && (
        <section id="experience" className="container" style={{ padding: '6rem 1.5rem', borderTop: '1px solid var(--border-color)' }}>
           <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}><span className="text-gradient">02.</span> Where I've Worked</h2>
           <div style={{ position: 'relative', borderLeft: '2px solid var(--border-color)', marginLeft: '1rem', paddingLeft: '2rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
             {data.experience.map((exp, index) => (
               <div key={index} className="animate-fade-in" style={{ position: 'relative' }}>
                 <div style={{ position: 'absolute', left: '-2.45rem', top: '0', width: '1rem', height: '1rem', borderRadius: '50%', background: 'var(--primary)', border: '2px solid var(--bg-base)' }}></div>
                 <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.25rem' }}>{exp.role} <span style={{ color: 'var(--text-muted)', fontWeight: '400' }}>@ {exp.company}</span></h3>
                 <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem', fontFamily: 'monospace' }}>{exp.duration}</p>
                 <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', whiteSpace: 'pre-wrap', maxWidth: '700px' }}>{exp.description}</p>
               </div>
             ))}
           </div>
        </section>
      )}

      {/* Projects Section */}
      {data.projects.length > 0 && (
        <section id="projects" className="container" style={{ padding: '6rem 1.5rem', borderTop: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}><span className="text-gradient">03.</span> Some Things I've Built</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {data.projects.map((proj, index) => (
              <div key={index} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                   <div style={{ color: 'var(--primary)' }}><ExternalLink size={30} /></div>
                   {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}><ExternalLink size={20} className="hover:text-primary transition-colors" /></a>}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>{proj.title}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', flexGrow: 1 }}>{proj.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.875rem', fontFamily: 'monospace', color: 'var(--secondary)' }}>
                  {proj.technologies.split(',').map((tech, idx) => <span key={idx}>{tech.trim()}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications Section */}
      {data.certifications.length > 0 && (
        <section id="certifications" className="container" style={{ padding: '6rem 1.5rem', borderTop: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}><span className="text-gradient">04.</span> Certifications</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {data.certifications.map((cert, index) => (
              <div key={index} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
                {cert.image && (
                  <div style={{ marginBottom: '1.5rem', borderRadius: '0.5rem', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                    <img src={cert.image} alt={cert.name} style={{ width: '100%', height: 'auto', display: 'block' }} />
                  </div>
                )}
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#fff' }}>{cert.name}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: '500' }}>{cert.issuer}</p>
                <div style={{ color: 'var(--secondary)', fontSize: '0.875rem', fontFamily: 'monospace' }}>
                  {cert.year}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="container text-center" style={{ padding: '8rem 1.5rem 6rem', borderTop: '1px solid var(--border-color)' }}>
        <p className="text-gradient" style={{ fontFamily: 'monospace', marginBottom: '1rem' }}>05. What's Next?</p>
        <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Get In Touch</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: '1.7' }}>
          My inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', marginBottom: '4rem' }}>
          {data.email && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
               <Mail className="text-primary" /> <span>{data.email}</span>
            </div>
          )}
          {data.phone && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
               <Phone className="text-primary" /> <span>{data.phone}</span>
            </div>
          )}
          {data.location && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
               <MapPin className="text-primary" /> <span>{data.location}</span>
            </div>
          )}
          {data.website && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
               <Globe className="text-primary" /> <a href={data.website.startsWith('http') ? data.website : `https://${data.website}`} className="hover:text-primary transition-colors">{data.website}</a>
            </div>
          )}
        </div>
        {data.email && (
          <a href={`mailto:${data.email}`} className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.125rem' }}>Say Hello</a>
        )}
      </section>

      {/* Footer */}
      <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', fontFamily: 'monospace' }}>
        <p>Built with BrAInova AI & React</p>
      </footer>
    </div>
  );
};

export default Portfolio;

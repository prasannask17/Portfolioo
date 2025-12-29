import React from 'react';
import { personalInfo, socialLinks } from '../data/mock';
import { Mail, Phone, Github, Linkedin, Code2, Trophy } from 'lucide-react';

const iconMap = {
  Github,
  Linkedin,
  Mail,
  Code2,
  Trophy
};

const Contact = () => {
  return (
    <section id="contact" className="section-container" style={{ background: 'rgba(26, 26, 46, 0.5)' }}>
      <div className="section-number">04</div>
      <div className="container">
        <div className="japanese-text" style={{ marginBottom: '16px' }}>連絡先</div>
        <h2 className="neon-heading" style={{ marginBottom: '60px', textAlign: 'center' }}>
          GET IN TOUCH
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', maxWidth: '1000px', margin: '0 auto' }}>
          <div className="cyber-card" style={{ textAlign: 'center' }}>
            <Mail size={40} color="var(--neon-pink)" style={{ margin: '0 auto 20px' }} />
            <p style={{ color: 'var(--neon-cyan)', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>
              Email
            </p>
            <a 
              href={`mailto:${personalInfo.email}`} 
              style={{ 
                color: 'var(--text-primary)', 
                textDecoration: 'none',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--neon-pink)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            >
              {personalInfo.email}
            </a>
          </div>
          
          <div className="cyber-card" style={{ textAlign: 'center' }}>
            <Phone size={40} color="var(--neon-cyan)" style={{ margin: '0 auto 20px' }} />
            <p style={{ color: 'var(--neon-cyan)', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>
              Phone
            </p>
            <a 
              href={`tel:${personalInfo.phone}`} 
              style={{ 
                color: 'var(--text-primary)', 
                textDecoration: 'none',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--neon-cyan)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            >
              {personalInfo.phone}
            </a>
          </div>
        </div>
        
        <div style={{ marginTop: '60px' }}>
          <h3 style={{ 
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '1.5rem',
            color: 'var(--neon-purple)', 
            textAlign: 'center',
            marginBottom: '40px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em'
          }}>
            Connect with me
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '24px', maxWidth: '800px', margin: '0 auto' }}>
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <div key={link.name} className="contact-card">
                  <Icon size={36} color="var(--neon-cyan)" style={{ margin: '0 auto 16px' }} />
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '12px', color: 'var(--text-secondary)' }}>
                    {link.name}
                  </p>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      padding: '8px 16px',
                      border: '1px solid var(--neon-purple)',
                      color: 'var(--neon-purple)',
                      textDecoration: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      clipPath: 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--neon-purple)';
                      e.currentTarget.style.color = 'var(--bg-primary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--neon-purple)';
                    }}
                  >
                    Visit
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

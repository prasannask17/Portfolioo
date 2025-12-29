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
    <section id="contact" className="section-container" style={{ background: 'var(--bg-card)' }}>
      <div className="container">
        <h2 className="heading-2" style={{ marginBottom: '48px', color: 'var(--text-primary)' }}>
          GET IN TOUCH
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          <div>
            <p className="body-large" style={{ marginBottom: '32px', lineHeight: '1.6' }}>
              I'm always interested in hearing about new opportunities, collaborations, or just having a chat about technology.
            </p>
            
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <Mail size={24} color="var(--brand-primary)" />
                <div>
                  <p className="caption" style={{ marginBottom: '4px' }}>EMAIL</p>
                  <a href={`mailto:${personalInfo.email}`} className="contact-link">
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Phone size={24} color="var(--brand-primary)" />
                <div>
                  <p className="caption" style={{ marginBottom: '4px' }}>PHONE</p>
                  <a href={`tel:${personalInfo.phone}`} className="contact-link">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="heading-4" style={{ color: 'var(--text-primary)', marginBottom: '24px' }}>
              Connect with me
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon];
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card"
                  >
                    <Icon size={32} color="var(--brand-primary)" />
                    <span className="body-small" style={{ marginTop: '12px' }}>{link.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

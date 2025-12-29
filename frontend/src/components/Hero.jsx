import React from 'react';
import { personalInfo, socialLinks } from '../data/mock';
import { Github, Linkedin, Mail, Code2, Trophy, ArrowDown } from 'lucide-react';

const iconMap = {
  Github,
  Linkedin,
  Mail,
  Code2,
  Trophy
};

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <img
          src={personalInfo.heroImage}
          alt="Hero background"
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <h1 className="hero-title">{personalInfo.name}</h1>
        <p className="body-large" style={{ color: 'var(--text-primary)', marginBottom: '24px', maxWidth: '30ch' }}>
          {personalInfo.tagline}
        </p>
        
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {socialLinks.map((link) => {
            const Icon = iconMap[link.icon];
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label={link.name}
              >
                <Icon size={24} />
              </a>
            );
          })}
        </div>
        
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <a href="#projects" className="btn-primary">
            VIEW PROJECTS
          </a>
          <a href="#contact" className="btn-secondary">
            GET IN TOUCH
          </a>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <ArrowDown size={32} color="var(--brand-primary)" className="scroll-arrow" />
      </div>
    </section>
  );
};

export default Hero;

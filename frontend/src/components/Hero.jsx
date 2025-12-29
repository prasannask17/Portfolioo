import React from 'react';
import { personalInfo, socialLinks } from '../data/mock';
import { Github, Linkedin, Mail, Code2, Trophy, ChevronDown } from 'lucide-react';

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
      <div className="hero-image-bg">
        <img
          src="https://images.unsplash.com/photo-1706466615917-e44750d177d7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBuZW9uJTIwdG9reW98ZW58MHx8fHwxNzY3MDI0MTg5fDA&ixlib=rb-4.1.0&q=85"
          alt="Cyberpunk background"
        />
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-grid-bg"></div>
      
      <div className="hero-content">
        <div className="jersey-number">[ 10 ]</div>
        <div className="japanese-text">デベロッパー</div>
        <h1 className="neon-title" style={{ marginBottom: '24px' }}>
          {personalInfo.name}
        </h1>
        <p className="cyber-text" style={{ marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
          {personalInfo.tagline}
        </p>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
          {socialLinks.map((link) => {
            const Icon = iconMap[link.icon];
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-social-icon"
                aria-label={link.name}
              >
                <Icon size={24} />
              </a>
            );
          })}
        </div>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#projects" className="neon-btn-primary">
            View Projects
          </a>
          <a href="#contact" className="neon-btn-secondary">
            Get in Touch
          </a>
        </div>
      </div>
      
      <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
        <ChevronDown size={40} color="var(--neon-cyan)" style={{ animation: 'bounce 2s infinite' }} />
      </div>
    </section>
  );
};

export default Hero;

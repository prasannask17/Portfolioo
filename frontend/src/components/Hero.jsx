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
      <div className="hero-overlay" style={{ opacity: 0.85, background: 'radial-gradient(circle, rgba(10, 14, 39, 0.7), rgba(10, 14, 39, 0.95))' }}></div>
      <div className="hero-grid-bg"></div>
      
      <div className="hero-content">
        <div style={{ 
          background: 'rgba(10, 14, 39, 0.7)',
          backdropFilter: 'blur(10px)',
          padding: '60px 40px',
          borderRadius: '20px',
          border: '2px solid var(--neon-cyan)',
          boxShadow: '0 0 40px rgba(0, 245, 255, 0.3), inset 0 0 40px rgba(0, 245, 255, 0.1)'
        }}>
          <div className="jersey-number">[ 10 ]</div>
          <div className="japanese-text">デベロッパー</div>
          <h1 className="neon-title" style={{ marginBottom: '24px', textShadow: '0 0 20px var(--neon-cyan), 0 0 40px var(--neon-cyan), 0 0 60px var(--neon-cyan)' }}>
            {personalInfo.name}
          </h1>
          <p className="cyber-text" style={{ marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px', fontSize: '1.3rem', color: 'var(--text-primary)' }}>
            {personalInfo.tagline}
          </p>
          
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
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
                  style={{
                    background: 'rgba(255, 0, 110, 0.2)',
                    boxShadow: '0 0 20px var(--neon-pink), 0 0 30px var(--neon-pink)',
                    border: '3px solid var(--neon-pink)'
                  }}
                >
                  <Icon size={28} />
                </a>
              );
            })}
          </div>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#projects" className="neon-btn-primary" style={{ fontSize: '1.1rem', padding: '18px 48px' }}>
              View Projects
            </a>
            <a href="#contact" className="neon-btn-secondary" style={{ fontSize: '1.1rem', padding: '18px 48px' }}>
              Get in Touch
            </a>
          </div>
        </div>
      </div>
      
      <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
        <ChevronDown size={40} color="var(--neon-cyan)" style={{ animation: 'bounce 2s infinite' }} />
      </div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { personalInfo, experience, education } from '../data/mock';
import { MapPin, Briefcase, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-container">
      <div className="section-number">01</div>
      <div className="container">
        <div className="japanese-text" style={{ marginBottom: '16px' }}>プロフィール</div>
        <h2 className="neon-heading" style={{ marginBottom: '60px' }}>
          ABOUT ME
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          <div className="cyber-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <MapPin size={24} color="var(--neon-pink)" />
              <span style={{ color: 'var(--neon-cyan)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Location</span>
            </div>
            <p style={{ fontSize: '1.2rem', color: 'var(--neon-pink)', marginBottom: '24px', fontWeight: 600 }}>
              {personalInfo.location}
            </p>
            <p className="cyber-text">
              {personalInfo.bio}
            </p>
          </div>
          
          <div>
            <div className="cyber-card" style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <Briefcase size={24} color="var(--neon-cyan)" />
                <span style={{ color: 'var(--neon-cyan)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Experience</span>
              </div>
              {experience.map((exp) => (
                <div key={exp.id}>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '8px', fontWeight: 700 }}>
                    {exp.title}
                  </h3>
                  <p style={{ color: 'var(--neon-pink)', marginBottom: '8px', fontWeight: 600 }}>
                    {exp.company}
                  </p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {exp.period}
                  </p>
                  <p className="cyber-text" style={{ fontSize: '1rem' }}>
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="cyber-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <GraduationCap size={24} color="var(--neon-purple)" />
                <span style={{ color: 'var(--neon-cyan)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Education</span>
              </div>
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '8px', fontWeight: 700 }}>
                    {edu.degree}
                  </h3>
                  <p style={{ color: 'var(--neon-purple)', marginBottom: '8px', fontWeight: 600 }}>
                    {edu.institution}
                  </p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {edu.period}
                  </p>
                  <p style={{ color: 'var(--neon-cyan)', fontWeight: 600 }}>
                    CGPA: {edu.cgpa}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

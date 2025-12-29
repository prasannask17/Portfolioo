import React from 'react';
import { personalInfo, experience, education } from '../data/mock';
import { MapPin, Briefcase, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-container" style={{ background: 'var(--bg-page)' }}>
      <div className="container">
        <h2 className="heading-2" style={{ marginBottom: '48px', color: 'var(--text-primary)' }}>
          ABOUT ME
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <MapPin size={20} color="var(--brand-primary)" />
              <span className="caption" style={{ color: 'var(--text-secondary)' }}>LOCATION</span>
            </div>
            <p className="body-medium" style={{ marginBottom: '32px' }}>{personalInfo.location}</p>
            
            <p className="body-medium" style={{ lineHeight: '1.6', color: 'var(--text-secondary)' }}>
              {personalInfo.bio}
            </p>
          </div>
          
          <div>
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Briefcase size={20} color="var(--brand-primary)" />
                <span className="caption" style={{ color: 'var(--text-secondary)' }}>EXPERIENCE</span>
              </div>
              {experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: '16px' }}>
                  <h3 className="heading-5" style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>
                    {exp.title}
                  </h3>
                  <p className="body-small" style={{ color: 'var(--brand-primary)', marginBottom: '4px' }}>
                    {exp.company}
                  </p>
                  <p className="caption" style={{ marginBottom: '8px' }}>
                    {exp.period}
                  </p>
                  <p className="body-small" style={{ lineHeight: '1.5' }}>
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
            
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <GraduationCap size={20} color="var(--brand-primary)" />
                <span className="caption" style={{ color: 'var(--text-secondary)' }}>EDUCATION</span>
              </div>
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="heading-5" style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>
                    {edu.degree}
                  </h3>
                  <p className="body-small" style={{ color: 'var(--brand-primary)', marginBottom: '4px' }}>
                    {edu.institution}
                  </p>
                  <p className="caption" style={{ marginBottom: '4px' }}>
                    {edu.period}
                  </p>
                  <p className="body-small">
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

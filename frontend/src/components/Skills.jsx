import React from 'react';
import { skills } from '../data/mock';

const Skills = () => {
  return (
    <section id="skills" className="section-container" style={{ background: 'rgba(26, 26, 46, 0.5)' }}>
      <div className="section-number">02</div>
      <div className="container">
        <div className="japanese-text" style={{ marginBottom: '16px' }}>スキル</div>
        <h2 className="neon-heading" style={{ marginBottom: '60px' }}>
          TECH STACK
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          {skills.map((skillGroup, index) => (
            <div key={skillGroup.category} className="cyber-card">
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                marginBottom: '24px',
                paddingBottom: '16px',
                borderBottom: '2px solid var(--neon-cyan)'
              }}>
                <span style={{ 
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '1.5rem',
                  color: 'var(--neon-pink)',
                  fontWeight: 900
                }}>
                  [{String(index + 1).padStart(2, '0')}]
                </span>
                <h3 style={{ 
                  fontSize: '1.2rem', 
                  color: 'var(--neon-cyan)', 
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em'
                }}>
                  {skillGroup.category}
                </h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {skillGroup.items.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

import React from 'react';
import { skills } from '../data/mock';

const Skills = () => {
  return (
    <section id="skills" className="section-container" style={{ background: 'var(--bg-card)' }}>
      <div className="container">
        <h2 className="heading-2" style={{ marginBottom: '48px', color: 'var(--text-primary)' }}>
          SKILLS & TECHNOLOGIES
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
          {skills.map((skillGroup) => (
            <div key={skillGroup.category} className="skill-card">
              <h3 className="heading-4" style={{ color: 'var(--brand-primary)', marginBottom: '20px' }}>
                {skillGroup.category}
              </h3>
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

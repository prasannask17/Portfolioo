import React, { useState } from 'react';
import { projects } from '../data/mock';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  
  const filteredProjects = filter === 'featured' 
    ? projects.filter(p => p.featured)
    : projects;
  
  return (
    <section id="projects" className="section-container">
      <div className="section-number">03</div>
      <div className="container">
        <div className="japanese-text" style={{ marginBottom: '16px' }}>プロジェクト</div>
        <h2 className="neon-heading" style={{ marginBottom: '40px' }}>
          FEATURED WORK
        </h2>
        
        <div style={{ display: 'flex', gap: '20px', marginBottom: '60px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'neon-btn-primary' : 'neon-btn-secondary'}
            style={{ minWidth: '150px' }}
          >
            All Projects
          </button>
          <button
            onClick={() => setFilter('featured')}
            className={filter === 'featured' ? 'neon-btn-primary' : 'neon-btn-secondary'}
            style={{ minWidth: '150px' }}
          >
            Featured
          </button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '40px' }}>
          {filteredProjects.map((project, index) => (
            <div key={project.id} className="project-card">
              <div style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
                  {project.featured && (
                    <span className="featured-badge">FEATURED</span>
                  )}
                  <span style={{ 
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '2rem',
                    color: 'var(--neon-purple)',
                    fontWeight: 900,
                    opacity: 0.3,
                    marginLeft: 'auto'
                  }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                
                <h3 style={{ 
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '1.5rem', 
                  color: 'var(--neon-cyan)', 
                  marginBottom: '8px',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}>
                  {project.title}
                </h3>
                <p style={{ 
                  color: 'var(--neon-pink)', 
                  marginBottom: '16px',
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  fontWeight: 600
                }}>
                  {project.subtitle}
                </p>
                <p className="cyber-text" style={{ marginBottom: '24px', fontSize: '1rem' }}>
                  {project.description}
                </p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className="skill-tag" style={{ fontSize: '0.8rem' }}>
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div style={{ display: 'flex', gap: '16px' }}>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'var(--neon-cyan)',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.textShadow = 'var(--glow-cyan)'}
                      onMouseLeave={(e) => e.currentTarget.style.textShadow = 'none'}
                    >
                      <Github size={20} />
                      <span>Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'var(--neon-purple)',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.textShadow = 'var(--glow-purple)'}
                      onMouseLeave={(e) => e.currentTarget.style.textShadow = 'none'}
                    >
                      <ExternalLink size={20} />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

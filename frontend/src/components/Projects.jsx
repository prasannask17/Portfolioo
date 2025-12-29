import React, { useState } from 'react';
import { projects } from '../data/mock';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  
  const filteredProjects = filter === 'featured' 
    ? projects.filter(p => p.featured)
    : projects;
  
  return (
    <section id="projects" className="section-container" style={{ background: 'var(--bg-page)' }}>
      <div className="container">
        <h2 className="heading-2" style={{ marginBottom: '32px', color: 'var(--text-primary)' }}>
          FEATURED PROJECTS
        </h2>
        
        <div style={{ display: 'flex', gap: '16px', marginBottom: '48px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'btn-primary' : 'btn-secondary'}
            style={{ minWidth: '120px' }}
          >
            ALL PROJECTS
          </button>
          <button
            onClick={() => setFilter('featured')}
            className={filter === 'featured' ? 'btn-primary' : 'btn-secondary'}
            style={{ minWidth: '120px' }}
          >
            FEATURED
          </button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '32px' }}>
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div style={{ padding: '32px' }}>
                {project.featured && (
                  <span className="featured-badge">FEATURED</span>
                )}
                <h3 className="heading-4" style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>
                  {project.title}
                </h3>
                <p className="caption" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
                  {project.subtitle}
                </p>
                <p className="body-small" style={{ marginBottom: '24px', lineHeight: '1.6' }}>
                  {project.description}
                </p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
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
                      className="project-link"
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
                      className="project-link"
                    >
                      <ExternalLink size={20} />
                      <span>Live Demo</span>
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

// src/pages/Projects/Detail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from './data';
import './projects.css';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div style={{ padding: '2rem' }}>
        <p>Project not found.</p>
        <Link to=".." relative="path">← Back</Link>
      </div>
    );
  }

  return (
    <article style={{ padding: '2rem', maxWidth: '800px', marginInline: 'auto' }}>
      <h1>{project.title}</h1>
      {project.date && (
        <time style={{ fontSize: '0.9rem', opacity: 0.7 }}>{project.date}</time>
      )}

      {project.cover && (
        <img src={project.cover} alt={project.title} className="project__hero" />
      )}

      {project.paragraphs.map((para, i) => (
        <p key={i} style={{ margin: '1rem 0', lineHeight: 1.7 }}>{para}</p>
      ))}

      {project.tech && (
        <ul className="project__stack">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}

      <div className="project__links">
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            Live Demo ↗
          </a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noopener noreferrer">
            GitHub Repo ↗
          </a>
        )}
      </div>

      <Link to="/#projects" style={{ display: 'inline-block', marginTop: '2rem' }}>
        ← Back to projects
      </Link>


    </article>
  );
}

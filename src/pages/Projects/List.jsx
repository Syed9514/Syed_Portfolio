// src/pages/Projects/List.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from './data';
import './projects.css';

export default function ProjectList() {
  return (
    <>
      <h2 className="projects__heading">My&nbsp;Projects</h2>

      <div className="projects__grid">
        {projects.map((p) => (
          <article key={p.id} className="card">
            <Link to={`/projects/${p.id}`} className="card__link">
              {/* image */}
              {p.cover && (
                <div className="card__img-wrapper">
                  <img src={p.cover} alt={p.title} className="card__img" />
                </div>
              )}

              <div className="card__body">
                <h3>{p.title}</h3>
                <p className="card__intro">{p.intro}</p>

                {/* tech chips (optional) */}
                {p.tech && (
                  <ul className="card__tech">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}

                <span className="card__cta">Read more →</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}

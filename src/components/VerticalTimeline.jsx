import React, { useEffect } from 'react';
import './VerticalTimeline.css';

/* Newest first */
const milestones = [
  {
    date: '2025 Jun – Present',
    title: 'React Developer',
    details:
      'Learning React; migrated my internship web‑design project to a full SPA with Redux & hooks.',
  },
  {
    date: '2025 Jan',
    title: 'Academic Project – Sign Language Detection',
    details:
      'Built a real‑time hand‑gesture translator using MediaPipe, CNN, and Flask.',
  },
  {
    date: '2024 Jul',
    title: 'Web‑Design Internship',
    details:
      'Created responsive pages with HTML, CSS, and vanilla JS for a local startup.',
  },
];

export default function VerticalTimeline() {
  /* Fade‑in logic */
  useEffect(() => {
    const items = document.querySelectorAll('.v-item');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            console.log('Visible:', entry.target); // ← debug log
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);     // stop observing once visible
          }
        });
      },
      {
        threshold: 0.25,            // 25 % visible
        rootMargin: '0px 0px -10% 0px',
      }
    );

    items.forEach((item) => {
      console.log('Observing:', item);           // ← debug log
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="v-timeline">
      <div className="v-line" />
      {milestones.map((m, i) => (
        <div className="v-item" key={i} style={{ transitionDelay: `${i * 0.5}s` }} >
          <span className="v-date">{m.date}</span>
          <h4>{m.title}</h4>
          <p>{m.details}</p>
        </div>
      ))}
    </div>
  );
}

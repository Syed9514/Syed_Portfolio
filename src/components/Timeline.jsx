import React, { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Timeline.css';

/* Timeline data — latest first */
const milestones = [
  {
    date: '2025 Jun–Present',
    title: 'React Developer',
    details:
      'Learning React; migrated my internship web‑design project to a full SPA with Redux & hooks.',
  },
  {
    date: '2025',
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

export default function Timeline() {
  const ref = useRef(null);

  const scroll = (dir) => {
    ref.current.scrollBy({
      left: dir === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  };

  return (
    <div className="timeline">
      <button className="nav left" onClick={() => scroll('left')}>
        <FaChevronLeft />
      </button>

      <div className="track" ref={ref}>
        {milestones.map((m, i) => (
          <div className="item" key={i}>
            <span className="date">{m.date}</span>
            <h4>{m.title}</h4>
            <p>{m.details}</p>
          </div>
        ))}
      </div>

      <button className="nav right" onClick={() => scroll('right')}>
        <FaChevronRight />
      </button>
    </div>
  );
}

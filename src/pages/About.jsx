import React, { useState } from 'react';
import VerticalTimeline from '../components/VerticalTimeline';
import './About.css';

export default function About() {
  const [showPlans, setShowPlans] = useState(false);

  return (
    <div className="about-wrapper">
      <h2>About Me</h2>

      <p>
        I’m <strong>Syed Kalam</strong>, an AI &amp; Data‑Science student and self‑taught
        full‑stack developer who loves turning ideas into interactive web apps.
        My recent focus is real‑time computer‑vision projects (MediaPipe) and
        front‑end performance with React &amp; Redux.
      </p>
      <br/>

      <h3>Learning Timeline & Roadmap</h3>
      <VerticalTimeline />

      <h3>Core Skills</h3>
      <ul className="skill-chips">
        <li>React</li><li>Redux</li><li>Python</li><li>MediaPipe</li>
        <li>TensorFlow</li><li>OpenCV</li><li>Flask</li><li>SQL</li>
      </ul>

      <h3>Currently Learning</h3>
      <p>
        Mern Full Stack , Eager to Build and Launch My Own Application along with Ai integration
      </p>

      {/* ─── Trigger for Future Plans ───────────────────── */}
      <div className="future-plans-wrapper">
        <button className="show-plans-btn" onClick={() => setShowPlans(true)}>
          {showPlans ? 'Explore My Goals' : 'View Future Plans'}
        </button>

        {showPlans && (
          <div className="future-plans">
            <h3>Future Plans</h3>
            <p>
              I aim to enhance my skills across both frontend and backend, explore AI-powered
              development, contribute to open-source, and build projects that solve real-world problems.
            </p>

            <div className="goals-tagline">
              <span>💻 Master MERN stack</span>
              <span>📚 Get certified in React & ML</span>
              <span>🚀 Contribute to open-source</span>
              <span>👨‍💼 Land a developer job</span>
              <span>🧠 Explore Generative AI</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

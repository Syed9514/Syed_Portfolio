import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__inner">
        <p className="hero__role">WEB DEVELOPER</p>
        <h1 className="hero__title">
          Hello, I'm<br/> <span className="multicolor-name">SYED KALAM</span>
        </h1>
        <p className="hero__desc">
          Passionate developer, engaging myself in building clean and interactive web experiences.
        </p>
        <div className="hero__actions">
          {/* <Link to="/#projects" className="btn btn--primary">Projects</Link> */}
          <a href="/#projects" className="btn btn--primary">View Projects</a>

          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="btn btn--outline">LinkedIn</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

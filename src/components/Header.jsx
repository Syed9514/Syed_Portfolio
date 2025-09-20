import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../Redux/themeSlice';
import { useLocation } from 'react-router-dom';          // ← NEW
import './Header.css';

const SECTION_IDS = ['home', 'about', 'projects', 'contact'];

/* helper: smooth‑scroll */
const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Header() {
  const dispatch = useDispatch();
  const dark     = useSelector((s) => s.theme.dark);

  const [open, setOpen]     = useState(false);   // drawer
  const [active, setActive] = useState('home');  // section in view
  const location            = useLocation();     // ← NEW

  /* lock body scroll when drawer open */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('dark', dark);
  }, [open,dark]);

  /* observe section visibility — rerun when route or hash changes */
  useEffect(() => {
    // close drawer on route change (optional)
    setOpen(false);

    const elements = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean);

  /* 👉 If no landing sections in DOM (detail page), set highlight manually */
    if (elements.length === 0) {
      if (location.pathname.startsWith('/projects')) {
        setActive('projects');
      } else {
        setActive('');                   // no highlight on other standalone pages
      }
      return;  
    }
    
    const observer = new IntersectionObserver(
      (entries) => {
        const visibles = entries.filter((e) => e.isIntersecting);
        if (visibles.length) {
          const nearest = visibles.reduce((prev, curr) =>
            Math.abs(curr.boundingClientRect.top) <
            Math.abs(prev.boundingClientRect.top)
              ? curr
              : prev
          );
          setActive(nearest.target.id);
        }
      },
      { threshold: 0.35 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
    /* rerun when path or hash changes */
  }, [location.pathname, location.hash]);        // ← UPDATED dependency

  /* helpers */
  const toggleDrawer = () => setOpen((o) => !o);
  const closeDrawer  = () => setOpen(false);
  const btnClass     = (id) => (active === id ? 'nav-active' : '');

  const btnProps = (id) => ({
    className: btnClass(id),
    onClick: () => { scrollTo(id); closeDrawer(); },
  });

  return (
    <>
      {/* ── top bar ─────────────────────────────────────── */}
      <header className="header">
        <div
          className={`logo-flip ${dark ? 'dark' : 'light'}`}
          onClick={() => dispatch(toggleTheme())}
        >
        <div className="logo-inner">
          <img src="/assets/logos/logo1.png"  alt="Light" className="logo-front" />
          <img src="/assets/logos/logo2.png" alt="Dark"  className="logo-back" />
        </div>
        </div>



        {/* desktop nav */}
        <nav className="nav-links">
          <button {...btnProps('home')}>Home</button>
          <button {...btnProps('about')}>About</button>
          <button {...btnProps('projects')}>Projects</button>
          <button {...btnProps('contact')}>Contact</button>
        </nav>

        

        {/* ☰ / ✕ */}
        <button
          className={`hamburger ${open ? 'open' : ''}`}
          aria-label="Toggle navigation"
          onClick={toggleDrawer}
        >
          <span /><span /><span />
        </button>
      </header>

      {/* ── drawer ──────────────────────────────────────── */}
      <nav className={`drawer ${open ? 'open' : ''}`}>
        <button {...btnProps('home')}>Home</button>
        <button {...btnProps('about')}>About</button>
        <button {...btnProps('projects')}>Projects</button>
        <button {...btnProps('contact')}>Contact</button>
      </nav>

      {/* backdrop */}
      <div
        className={`backdrop ${open ? 'show' : ''}`}
        onClick={closeDrawer}
      />
    </>
  );
}

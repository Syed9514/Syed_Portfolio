import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import ProjectList from './pages/Projects/List';
import ProjectDetail from './pages/Projects/Detail';
import Footer from './components/Footer';

/* Landing page with all scrollable sections */
function Landing() {
  return (
    <>
      <section id="home"><Home /></section>

      <section id="about"><About /></section>

      <section id="projects"><ProjectList /></section>

      <section id="contact"><Contact /></section>
    </>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/projects/:projectId" element={<ProjectDetail />} />
        <Route
          path="*"
          element={<h1 style={{ textAlign: 'center', marginTop: '4rem' }}>
            Page not found
          </h1>}
        />
      </Routes>
      <Footer/>
    </>
  );
}
    
  
  


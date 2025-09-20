import React from 'react';
import { Outlet } from 'react-router-dom';

const ProjectsLayout = () => (
  <section className="section" id="projects" style={{paddingTop:'6rem'}}>
    <Outlet />
  </section>
);

export default ProjectsLayout;

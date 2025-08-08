import React from 'react';
import './ProjectCard.css'; // optional styling

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <img src={project.image} alt={project.title} className="project-image" />
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.github_link && (
        <a href={project.github_link} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      )}
    </div>
  );
};

export default ProjectCard;

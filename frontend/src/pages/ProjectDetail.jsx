import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/projects/${id}/`)
      .then(res => {
        setProject(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Project not found');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <main>
        <div className="page-container">
          <div className="loading">Loading project details...</div>
        </div>
      </main>
    );
  }

  if (error || !project) {
    return (
      <main>
        <div className="page-container">
          <h1>Project Not Found</h1>
          <p>The project you're looking for doesn't exist.</p>
          <Link to="/projects" className="btn">Back to Projects</Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="page-container">
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/projects" className="btn btn-secondary" style={{ marginBottom: '2rem' }}>
            ← Back to Projects
          </Link>
        </div>

        <div className="grid grid-2">
          <div>
            <h1>{project.title}</h1>
            <p style={{ fontSize: '1.2rem', color: '#718096', marginBottom: '2rem' }}>
              {project.description}
            </p>
            
            <div className="card">
              <h3>Project Overview</h3>
              <p><strong>Technologies Used:</strong> {project.technologies}</p>
              {project.github_link && (
                <p><strong>GitHub Repository:</strong> 
                  <a href={project.github_link} target="_blank" rel="noopener noreferrer" style={{ marginLeft: '0.5rem' }}>
                    View on GitHub
                  </a>
                </p>
              )}
              {project.live_link && (
                <p><strong>Live Demo:</strong> 
                  <a href={project.live_link} target="_blank" rel="noopener noreferrer" style={{ marginLeft: '0.5rem' }}>
                    Visit Live Site
                  </a>
                </p>
              )}
            </div>
          </div>

          <div>
            <div className="card">
              <h3>Project Details</h3>
              <div style={{ marginBottom: '1rem' }}>
                <h4>Key Features</h4>
                <ul style={{ marginLeft: '1rem' }}>
                  <li>Modern web application built with React and Django</li>
                  <li>Responsive design for all devices</li>
                  <li>RESTful API architecture</li>
                  <li>Database integration and management</li>
                  <li>User authentication and authorization</li>
                </ul>
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <h4>Technical Stack</h4>
                <ul style={{ marginLeft: '1rem' }}>
                  <li><strong>Frontend:</strong> React, JavaScript, HTML5, CSS3</li>
                  <li><strong>Backend:</strong> Django, Python, REST API</li>
                  <li><strong>Database:</strong> SQLite/PostgreSQL</li>
                  <li><strong>Deployment:</strong> Vercel, Heroku, or AWS</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <section style={{ marginTop: '3rem' }}>
          <h2>Project Gallery</h2>
          <div className="card">
            <div style={{ 
              height: '300px', 
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}>
              Project Screenshot Placeholder
            </div>
            <p style={{ textAlign: 'center', marginTop: '1rem', color: '#718096' }}>
              Screenshots and demo images would be displayed here
            </p>
          </div>
        </section>

        <section style={{ marginTop: '3rem' }}>
          <h2>Development Process</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3>Planning</h3>
              <p>Requirements analysis, wireframing, and project architecture design.</p>
            </div>
            <div className="card">
              <h3>Development</h3>
              <p>Agile development process with regular iterations and testing.</p>
            </div>
            <div className="card">
              <h3>Deployment</h3>
              <p>Production deployment with monitoring and maintenance.</p>
            </div>
          </div>
        </section>

        <section style={{ marginTop: '3rem' }}>
          <h2>Challenges & Solutions</h2>
          <div className="grid grid-2">
            <div className="card">
              <h3>Challenges Faced</h3>
              <ul style={{ marginLeft: '1rem' }}>
                <li>Complex state management in React</li>
                <li>API integration and data flow</li>
                <li>Responsive design implementation</li>
                <li>Performance optimization</li>
              </ul>
            </div>
            <div className="card">
              <h3>Solutions Implemented</h3>
              <ul style={{ marginLeft: '1rem' }}>
                <li>Used React Context and custom hooks</li>
                <li>Implemented proper error handling</li>
                <li>Mobile-first responsive design</li>
                <li>Code splitting and lazy loading</li>
              </ul>
            </div>
          </div>
        </section>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {project.github_link && (
              <a href={project.github_link} target="_blank" rel="noopener noreferrer" className="btn">
                View Source Code
              </a>
            )}
            {project.live_link && (
              <a href={project.live_link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Live Demo
              </a>
            )}
            <Link to="/projects" className="btn btn-secondary">
              View All Projects
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProjectDetail; 
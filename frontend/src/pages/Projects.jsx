import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('http://localhost:8000/api/projects/')
      .then(res => {
        setProjects(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="page-container">
      <h1>My Portfolio</h1>
      <p style={{ fontSize: '1.2rem', color: '#cccccc', marginBottom: '3rem' }}>
        Here are some of the projects I've worked on. Each one represents a unique challenge 
        and an opportunity to learn and grow as a developer.
      </p>

      {loading ? (
        <div className="loading">Loading projects...</div>
      ) : projects.length > 0 ? (
        <div className="grid grid-2">
          {projects.map(project => (
            <div key={project.id} className="card">
              {/* Project Image Placeholder */}
              <div 
                className="project-image"
                style={{
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.2rem',
                  fontWeight: 'bold'
                }}
              >
                {project.title}
              </div>
              
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p><strong>Technologies:</strong> {project.technologies}</p>
              <div className="project-links">
                <Link to={`/projects/${project.id}`} className="btn btn-secondary">
                  View Details
                </Link>
                {project.github_link && (
                  <a href={project.github_link} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                )}
                {project.live_link && (
                  <a href={project.live_link} target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>No projects available</h3>
          <p>Check back soon for new projects!</p>
        </div>
      )}

      <section style={{ marginTop: '4rem' }}>
        <h2>What I'm Working On</h2>
        <div className="grid grid-2">
          <div className="card">
            <h3>Current Focus</h3>
            <p>
              I'm currently focused on expanding my knowledge in modern web technologies 
              and building more complex applications that solve real-world problems.
            </p>
          </div>
          <div className="card">
            <h3>Future Goals</h3>
            <p>
              I'm excited to work on more challenging projects, learn new technologies, 
              and contribute to open-source projects that make a difference.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Projects

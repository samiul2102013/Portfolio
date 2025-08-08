import { useState, useEffect } from "react";
import { getProjects } from "../services/api";

function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects().then(data => {
      console.log("Fetched projects:", data);
      setProjects(data);
      setLoading(false);
    }).catch(error => {
      console.error("Error fetching projects:", error);
      setLoading(false);
    });
  }, []);

  return (
    <div className="page-container">
      <h1>About Me</h1>
      
      <div style={{ marginBottom: '3rem' }}>
        <p>
          I'm a passionate full-stack developer with strong expertise in Django, React, and modern web technologies. 
          I create elegant solutions that solve real-world problems and deliver exceptional user experiences.
        </p>
        <p>
          With a proven track record in delivering cutting-edge solutions, including API integration, 
          third-party libraries, and performance optimization, I'm adept at debugging to ensure high-quality, 
          responsive applications. I'm an agile collaborator committed to staying current with industry trends.
        </p>
        <p>
          If you're seeking a skilled full-stack developer to breathe life into your project and exceed your expectations, 
          I am here to collaborate and create magic together. Reach out, and let's transform your vision into a reality!
        </p>
      </div>

      <h2>What I'm Doing</h2>
      <div className="service-grid">
        <div className="service-card">
          <div className="service-icon">📱</div>
          <h3>Web Development</h3>
          <p>Professional development of modern web applications using React, Django, and cutting-edge technologies.</p>
        </div>
        
        <div className="service-card">
          <div className="service-icon">{`{/}`}</div>
          <h3>Backend Development</h3>
          <p>High-quality development of robust APIs and server-side logic with Django and Python.</p>
        </div>
        
        <div className="service-card">
          <div className="service-icon">🎨</div>
          <h3>UI/UX Design</h3>
          <p>The most modern and high-quality design made at a professional level with user-centered approach.</p>
        </div>
        
        <div className="service-card">
          <div className="service-icon">⚙️</div>
          <h3>Full-Stack Solutions</h3>
          <p>High-performance full-stack services designed for scalability and seamless user experiences.</p>
        </div>
      </div>

      {/* Research Work Section */}
      <div className="research-section">
        <h2>Research & Publications</h2>
        <div className="research-item">
          <div className="research-icon">📊</div>
          <div className="research-content">
            <h4>Machine Learning in Web Development</h4>
            <p>Research on implementing AI-driven features in modern web applications, focusing on user experience optimization and predictive analytics.</p>
            <div className="research-tags">
              <span className="research-tag">Machine Learning</span>
              <span className="research-tag">Web Development</span>
              <span className="research-tag">AI/ML</span>
            </div>
          </div>
        </div>

        <div className="research-item">
          <div className="research-icon">🔬</div>
          <div className="research-content">
            <h4>Performance Optimization Techniques</h4>
            <p>Study on advanced optimization strategies for React and Django applications, including code splitting, lazy loading, and database optimization.</p>
            <div className="research-tags">
              <span className="research-tag">Performance</span>
              <span className="research-tag">React</span>
              <span className="research-tag">Django</span>
            </div>
          </div>
        </div>

        <div className="research-item">
          <div className="research-icon">🌐</div>
          <div className="research-content">
            <h4>Modern Web Architecture Patterns</h4>
            <p>Analysis of contemporary web architecture patterns and their implementation in scalable applications, focusing on microservices and API design.</p>
            <div className="research-tags">
              <span className="research-tag">Architecture</span>
              <span className="research-tag">Microservices</span>
              <span className="research-tag">API Design</span>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading featured projects...</div>
      ) : projects.length > 0 && (
        <section style={{ marginTop: '4rem' }}>
          <h2>Featured Projects</h2>
          <div className="grid grid-2">
            {projects.slice(0, 4).map((project, index) => (
              <div key={index} className="card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.technologies && (
                  <p><strong>Technologies:</strong> {project.technologies}</p>
                )}
                <div className="project-links">
                  <a href={`/projects/${project.id}`} className="btn btn-secondary">
                    View Details
                  </a>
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
          
          {projects.length > 4 && (
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <a href="/projects" className="btn">View All Projects</a>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default Home;

import { useEffect, useState } from "react"
import axios from "axios"

function Skills() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get("http://localhost:8000/api/skills/")
      .then(res => {
        setSkills(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  return (
    <main>
      <div className="page-container">
        <h1>My Skills</h1>
        <p style={{ fontSize: '1.2rem', color: '#718096', marginBottom: '3rem' }}>
          Here's an overview of my technical skills and proficiency levels. 
          I'm constantly learning and improving my abilities.
        </p>

        {loading ? (
          <div className="loading">Loading skills...</div>
        ) : skills.length > 0 ? (
          <div className="grid grid-2">
            {skills.map(skill => (
              <div key={skill.id} className="card">
                <div className="skill-item">
                  <div className="skill-name">{skill.name}</div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                  <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#718096' }}>
                    {skill.proficiency}% proficiency
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <h3>No skills available</h3>
            <p>Skills will be added soon!</p>
          </div>
        )}

        <section style={{ marginTop: '4rem' }}>
          <h2>Skill Categories</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3>Frontend Development</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li>• React & React Hooks</li>
                <li>• JavaScript (ES6+)</li>
                <li>• HTML5 & CSS3</li>
                <li>• Responsive Design</li>
                <li>• Modern UI/UX</li>
              </ul>
            </div>
            <div className="card">
              <h3>Backend Development</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li>• Django & Django REST</li>
                <li>• Python</li>
                <li>• RESTful APIs</li>
                <li>• Database Design</li>
                <li>• Server Management</li>
              </ul>
            </div>
            <div className="card">
              <h3>Tools & Technologies</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li>• Git & GitHub</li>
                <li>• Docker</li>
                <li>• AWS</li>
                <li>• PostgreSQL</li>
                <li>• Testing & CI/CD</li>
              </ul>
            </div>
          </div>
        </section>

        <section style={{ marginTop: '4rem' }}>
          <h2>Continuous Learning</h2>
          <div className="grid grid-2">
            <div className="card">
              <h3>Current Focus</h3>
              <p>
                I'm currently expanding my knowledge in advanced React patterns, 
                TypeScript, and cloud deployment strategies.
              </p>
            </div>
            <div className="card">
              <h3>Future Goals</h3>
              <p>
                I'm excited to learn more about machine learning integration, 
                microservices architecture, and emerging web technologies.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Skills

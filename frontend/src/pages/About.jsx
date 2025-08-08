function About() {
  return (
    <main>
      <div className="page-container">
        <h1>About Me</h1>
        
        <div className="grid grid-2">
          <div>
            <h2>Who I Am</h2>
            <p>
              I'm a passionate full-stack developer with expertise in Django, React, and modern web technologies. 
              I love creating elegant solutions that solve real-world problems and deliver exceptional user experiences.
            </p>
            <p>
              With a strong foundation in both frontend and backend development, I specialize in building 
              scalable web applications that are both functional and beautiful. My journey in web development 
              has taught me the importance of clean code, user-centered design, and continuous learning.
            </p>
          </div>
          
          <div>
            <h2>My Approach</h2>
            <p>
              I believe in writing clean, maintainable code and creating intuitive user interfaces. 
              Every project I work on is an opportunity to learn something new and push the boundaries 
              of what's possible on the web.
            </p>
            <p>
              I'm always excited to take on new challenges and collaborate with teams to build 
              innovative solutions that make a difference.
            </p>
          </div>
        </div>

        <section style={{ marginTop: '3rem' }}>
          <h2>My Expertise</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3>Frontend Development</h3>
              <p>React, JavaScript, HTML5, CSS3, Responsive Design, Modern UI/UX</p>
            </div>
            <div className="card">
              <h3>Backend Development</h3>
              <p>Django, Python, REST APIs, Database Design, Server Management</p>
            </div>
            <div className="card">
              <h3>Tools & Technologies</h3>
              <p>Git, Docker, AWS, PostgreSQL, MongoDB, Testing, CI/CD</p>
            </div>
          </div>
        </section>

        <section style={{ marginTop: '3rem' }}>
          <h2>What Drives Me</h2>
          <div className="grid grid-2">
            <div className="card">
              <h3>Problem Solving</h3>
              <p>
                I love tackling complex problems and finding elegant solutions. Every challenge 
                is an opportunity to grow and improve my skills.
              </p>
            </div>
            <div className="card">
              <h3>Continuous Learning</h3>
              <p>
                Technology evolves rapidly, and I'm committed to staying current with the latest 
                trends and best practices in web development.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default About

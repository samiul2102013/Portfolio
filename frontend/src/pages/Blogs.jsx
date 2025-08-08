import { useState, useEffect } from 'react'
import axios from 'axios'

function Blogs() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // For now, we'll use mock data since we haven't created the blogs API yet
    setBlogs([
      {
        id: 1,
        title: "Building a Portfolio with Django and React",
        excerpt: "Learn how to create a modern portfolio website using Django for the backend and React for the frontend...",
        content: "In this comprehensive guide, I'll walk you through the process of building a professional portfolio website using Django and React. We'll cover everything from setting up the development environment to deploying your application.",
        author: "Samiul Hasan",
        date: "2025-08-07",
        tags: ["Django", "React", "Web Development", "Portfolio"]
      },
      {
        id: 2,
        title: "Modern Web Development Best Practices",
        excerpt: "Discover the latest best practices for building scalable and maintainable web applications...",
        content: "Web development is constantly evolving, and staying up-to-date with the latest best practices is crucial for building successful applications. In this article, I'll share my insights on modern web development practices.",
        author: "Samiul Hasan",
        date: "2025-08-05",
        tags: ["Web Development", "Best Practices", "JavaScript", "CSS"]
      },
      {
        id: 3,
        title: "The Future of Full-Stack Development",
        excerpt: "Exploring emerging technologies and trends that will shape the future of web development...",
        content: "As technology continues to advance, full-stack development is evolving rapidly. Let's explore the emerging trends and technologies that will define the future of web development.",
        author: "Samiul Hasan",
        date: "2025-08-03",
        tags: ["Full-Stack", "Technology", "Future", "Development"]
      }
    ])
    setLoading(false)
  }, [])

  return (
    <main>
      <div className="page-container">
        <h1>Blog</h1>
        <p style={{ fontSize: '1.2rem', color: '#718096', marginBottom: '3rem' }}>
          Thoughts, tutorials, and insights about web development, technology, and my journey as a developer.
        </p>

        {loading ? (
          <div className="loading">Loading blog posts...</div>
        ) : blogs.length > 0 ? (
          <div className="grid grid-2">
            {blogs.map(blog => (
              <div key={blog.id} className="card">
                <div style={{ marginBottom: '1rem' }}>
                  <span style={{ 
                    fontSize: '0.9rem', 
                    color: '#667eea', 
                    fontWeight: '500' 
                  }}>
                    {blog.date}
                  </span>
                </div>
                <h3>{blog.title}</h3>
                <p style={{ color: '#718096', marginBottom: '1rem' }}>
                  {blog.excerpt}
                </p>
                <div style={{ marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.9rem', color: '#718096' }}>
                    By {blog.author}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  {blog.tags.map((tag, index) => (
                    <span key={index} style={{
                      padding: '0.25rem 0.75rem',
                      background: 'rgba(102, 126, 234, 0.1)',
                      color: '#667eea',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '500'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="btn btn-secondary">Read More</button>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <h3>No blog posts available</h3>
            <p>Check back soon for new articles!</p>
          </div>
        )}

        <section style={{ marginTop: '4rem' }}>
          <h2>Topics I Write About</h2>
          <div className="grid grid-3">
            <div className="card" style={{ textAlign: 'center' }}>
              <h3>Web Development</h3>
              <p>Tutorials and guides on modern web development technologies and best practices.</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3>Technology Trends</h3>
              <p>Insights into emerging technologies and their impact on the development landscape.</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3>Personal Growth</h3>
              <p>Lessons learned and experiences from my journey as a developer.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Blogs 
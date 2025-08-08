import { useState } from "react"
import axios from "axios"

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    
    axios.post("http://localhost:8000/api/contact/", form)
      .then(() => {
        setSuccess(true)
        setForm({ name: "", email: "", message: "" })
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }

  return (
    <main>
      <div className="page-container">
        <h1>Get In Touch</h1>
        <p style={{ fontSize: '1.2rem', color: '#718096', marginBottom: '3rem' }}>
          I'm always interested in new opportunities and exciting projects. 
          Feel free to reach out if you'd like to work together or just want to say hello!
        </p>

        <div className="grid grid-2">
          <div>
            <h2>Let's Connect</h2>
            <p>
              Whether you have a project in mind, want to discuss potential collaborations, 
              or just want to chat about technology, I'd love to hear from you.
            </p>
            <p>
              I'm particularly interested in:
            </p>
            <ul style={{ marginLeft: '2rem', marginTop: '1rem' }}>
              <li>Full-stack web development projects</li>
              <li>React and Django development opportunities</li>
              <li>Open source contributions</li>
              <li>Technology discussions and networking</li>
            </ul>
          </div>

          <div>
            <h2>Contact Information</h2>
            <div className="card">
              <h3>Email</h3>
              <p>samiul.hasan@example.com</p>
              
              <h3>Location</h3>
              <p>Available for remote work worldwide</p>
              
              <h3>Response Time</h3>
              <p>I typically respond within 24 hours</p>
            </div>
          </div>
        </div>

        <section style={{ marginTop: '3rem' }}>
          <h2>Send a Message</h2>
          {success && (
            <div className="success-message">
              Thank you! Your message has been sent successfully. I'll get back to you soon.
            </div>
          )}
          
          <form onSubmit={handleSubmit} style={{ maxWidth: '600px' }}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or what you'd like to discuss..."
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="btn"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Contact

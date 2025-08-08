import ProfilePicture from './ProfilePicture'

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="profile-info">
        <div style={{ position: 'relative' }}>
          <ProfilePicture />
          <div className="online-status"></div>
        </div>
        <div className="profile-name">Samiul Hasan</div>
        <div className="profile-title">Full-Stack Developer</div>
      </div>

      <div className="contact-info">
        <div className="contact-item">
          <div className="contact-icon">📧</div>
          <div className="contact-text">samiul.hasan@example.com</div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📱</div>
          <div className="contact-text">+1 234 567 8900</div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📍</div>
          <div className="contact-text">Available for remote work worldwide</div>
        </div>
      </div>

      <div className="social-media">
        <a href="https://github.com/samiulhasan" target="_blank" rel="noopener noreferrer" className="social-icon">
          GH
        </a>
        <a href="https://linkedin.com/in/samiulhasan" target="_blank" rel="noopener noreferrer" className="social-icon">
          LI
        </a>
        <a href="https://twitter.com/samiulhasan" target="_blank" rel="noopener noreferrer" className="social-icon">
          TW
        </a>
        <a href="mailto:samiul.hasan@example.com" className="social-icon">
          EM
        </a>
      </div>
    </div>
  )
}

export default Sidebar 
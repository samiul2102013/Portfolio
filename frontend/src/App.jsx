import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Skills from './pages/Skills'
import Blogs from './pages/Blogs'
import Contact from './pages/Contact'

function NavigationTabs() {
  const location = useLocation()
  
  return (
    <div className="nav-tabs">
      <Link to="/" className={`nav-tab ${location.pathname === '/' ? 'active' : ''}`}>
        About
      </Link>
      <Link to="/projects" className={`nav-tab ${location.pathname === '/projects' ? 'active' : ''}`}>
        Portfolio
      </Link>
      <Link to="/skills" className={`nav-tab ${location.pathname === '/skills' ? 'active' : ''}`}>
        Resume
      </Link>
      <Link to="/blogs" className={`nav-tab ${location.pathname === '/blogs' ? 'active' : ''}`}>
        Blog
      </Link>
      <Link to="/contact" className={`nav-tab ${location.pathname === '/contact' ? 'active' : ''}`}>
        Contact
      </Link>
    </div>
  )
}

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex' }}>
        <Sidebar />
        <div className="main-content">
          <NavigationTabs />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App

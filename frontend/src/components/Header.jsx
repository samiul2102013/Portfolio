import { Link } from "react-router-dom"

function Header() {
  return (
    <header>
      <nav>
        <Link to="/" className="logo">
          Samiul Hasan
        </Link>
        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/blogs">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>
    </header>
  )
}

export default Header

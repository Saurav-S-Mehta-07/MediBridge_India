import "./Navbar.css";
import { ArrowUpRight, Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="MediBridge India home">
        <span className="brand-mark">
          M<span>+</span>
        </span>
        <span className="brand-name">
          MediBridge <small>INDIA</small>
        </span>
      </Link>
      <details
        className="mobile-nav"
        onClick={(event) => {
          if (event.target.closest("a")) event.currentTarget.open = false;
        }}
      >
        <summary aria-label="Toggle navigation menu">
          <Menu size={22} />
        </summary>
        <nav aria-label="Mobile navigation">
          <Link to="/hospitals">Find Hospitals</Link>
          <Link to="/treatments">Treatments</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/ai-assistant">AI Assistant</Link>
          <Link to="/about">About Us</Link>
          <Link to="/login">Login</Link>
          <Link className="nav-mobile-cta" to="/register">
            Get Started
          </Link>
        </nav>
      </details>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/hospitals">Find Hospitals</NavLink>
        <NavLink to="/treatments">Treatments</NavLink>
        <NavLink to="/how-it-works">How It Works</NavLink>
        <NavLink to="/ai-assistant">AI Assistant</NavLink>
        <NavLink to="/about">About Us</NavLink>
      </nav>
      <div className="header-actions">
        <Link className="login-link" to="/login">
          Login
        </Link>
        <Link className="button button-primary" to="/register">
          Get Started <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}

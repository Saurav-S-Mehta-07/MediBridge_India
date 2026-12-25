import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Button } from "../ui/Primitives.jsx";

const navLinks = [
  { to: "/hospitals", label: "Hospitals" },
  { to: "/treatments", label: "Specialties" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/travel", label: "Travel support" },
];

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="notice-bar">
        <span>Thoughtful coordination for your medical journey</span>
        <Link to="/how-it-works">
          Discover how it works <ArrowUpRight size={13} />
        </Link>
      </div>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="MediBridge India home">
          <span className="brand-mark">
            M<span>+</span>
          </span>
          <span className="brand-name">
            MediBridge<small>INDIA</small>
          </span>
        </Link>
        <button
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            className="mobile-nav-link"
            to="/about"
            onClick={() => setMenuOpen(false)}
          >
            About us
          </Link>
          <Link
            className="mobile-nav-link"
            to="/ai-assistance"
            onClick={() => setMenuOpen(false)}
          >
            AI assistance
          </Link>
          <div className="mobile-nav-actions">
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Log in
            </Link>
            <Button to="/register" variant="teal">
              Get started
            </Button>
          </div>
        </nav>
        <div className="header-actions">
          <Link className="login-link" to="/login">
            Log in
          </Link>
          <Button to="/register" variant="dark">
            Get started
          </Button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link to="/" className="brand brand-inverse">
              <span className="brand-mark">
                M<span>+</span>
              </span>
              <span className="brand-name">
                MediBridge<small>INDIA</small>
              </span>
            </Link>
            <p>
              Connecting the world to trusted healthcare in India, one
              considered step at a time.
            </p>
            <span className="footer-location">
              A patient coordination platform concept
            </span>
          </div>
          <div className="footer-col">
            <h3>Explore</h3>
            <Link to="/hospitals">Hospitals</Link>
            <Link to="/doctors">Doctors</Link>
            <Link to="/treatments">Specialties</Link>
            <Link to="/how-it-works">How it works</Link>
          </div>
          <div className="footer-col">
            <h3>Plan</h3>
            <Link to="/travel">Travel support</Link>
            <Link to="/ai-assistance">AI assistance</Link>
            <Link to="/faq">FAQs</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h3>Your space</h3>
            <Link to="/login">Log in</Link>
            <Link to="/register">Create an account</Link>
            <Link to="/portal/patient">Patient portal demo</Link>
          </div>
        </div>
        <div className="footer-disclaimer">
          MediBridge India is a coordination concept, not a medical provider.
          Demo listings are fictional. Clinical decisions, formal quotations,
          visa decisions and travel services remain with qualified providers and
          authorities.
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MediBridge India</span>
          <div>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
          <span>Made for a more considered care journey</span>
        </div>
      </footer>
    </>
  );
}

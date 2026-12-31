import "./Footer.css";
import { ArrowUpRight, Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark">
              M<span>+</span>
            </span>
            <span className="brand-name">
              MediBridge <small>INDIA</small>
            </span>
          </Link>
          <p>Thoughtful coordination for international healthcare journeys.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/hospitals">Hospitals</Link>
          <Link to="/treatments">Treatments</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/about">About Us</Link>
        </div>
        <div>
          <h3>Support</h3>
          <Link to="/ai-assistant">AI Assistant</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/contact">Medical Visa Information</Link>
          <Link to="/patient/dashboard">Patient Portal</Link>
        </div>
        <div>
          <h3>Legal</h3>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Use</Link>
          <Link to="/contact">Accessibility</Link>
        </div>
      </div>
      <p className="footer-disclaimer">
        MediBridge India is a frontend demonstration and coordination concept,
        not a medical provider. Hospital profiles, testimonials and quotations
        are illustrative. Clinical decisions remain with qualified healthcare
        professionals; formal prices, accreditation and visa decisions must be
        confirmed directly with providers and authorities.
      </p>
      <div className="footer-bottom">
        <span>© 2026 MediBridge India</span>
        <div className="social-links" aria-label="Social links">
          <a href="#linkedin" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a href="#instagram" aria-label="Instagram">
            <Instagram size={17} />
          </a>
          <a href="#youtube" aria-label="YouTube">
            <Youtube size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

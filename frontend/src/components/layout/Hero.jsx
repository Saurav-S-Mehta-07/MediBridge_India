import "./Hero.css";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero({
  eyebrow,
  title,
  text,
  image = "/images/hospital-exterior.jpg",
  primary = "/hospitals",
  primaryText = "Explore Hospitals",
  secondary = "/register",
  secondaryText = "Start Your Journey",
}) {
  return (
    <section className="hero">
      <div className="hero-copy">
        {eyebrow && (
          <p className="eyebrow eyebrow-light">
            <span />
            {eyebrow}
          </p>
        )}
        <h1>{title}</h1>
        <p className="hero-text">{text}</p>
        <div className="hero-actions">
          <Link className="button button-gold" to={primary}>
            {primaryText} <ArrowUpRight size={17} />
          </Link>
          <Link className="text-link-light" to={secondary}>
            {secondaryText} <ArrowRight size={17} />
          </Link>
        </div>
        <p className="hero-assurance">
          <ShieldCheck size={16} /> Coordination support; medical decisions
          remain with qualified professionals.
        </p>
      </div>
      <div className="hero-media">
        <img
          src={image}
          alt="Modern healthcare setting representing the MediBridge journey"
        />
        <div className="hero-floating-card">
          <span className="float-label">Journey support</span>
          <strong>
            From enquiry
            <br />
            to arrival
          </strong>
        </div>
        <div className="hero-image-label">
          Illustrative healthcare photography
        </div>
      </div>
    </section>
  );
}

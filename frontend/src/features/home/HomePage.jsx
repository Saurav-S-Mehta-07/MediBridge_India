import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseMedical,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  FileText,
  HeartPulse,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { hospitals, journey, specialties } from "../../app/data.js";
import {
  Button,
  DemoNote,
  Eyebrow,
  Photo,
  SectionHeading,
  SelectField,
} from "../../components/ui/Primitives.jsx";

const specialtyIcons = [
  HeartPulse,
  BriefcaseMedical,
  Sparkles,
  Stethoscope,
  BadgeCheck,
  CircleHelp,
];

export default function HomePage() {
  const navigate = useNavigate();
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");

  function searchDirectory(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (specialty) params.set("specialty", specialty);
    if (city) params.set("city", city);
    navigate(`/hospitals${params.size ? `?${params}` : ""}`);
  }

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <Eyebrow light>Medical journeys, made more considered</Eyebrow>
          <h1>
            Care, across
            <br />
            borders <em>and</em>
            <br />
            complexity.
          </h1>
          <p className="hero-intro">
            Explore care in India with a clearer way to organize provider
            discovery, treatment enquiries and the practical details around your
            journey.
          </p>
          <div className="hero-actions">
            <Button to="/hospitals" variant="gold">
              Explore hospitals
            </Button>
            <Link to="/how-it-works" className="text-link-light">
              A look at the journey <ArrowRight size={17} />
            </Link>
          </div>
          <div className="hero-footnote">
            <ShieldCheck size={16} />
            <span>
              Coordination support, with clinical decisions left to your care
              team.
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <Photo
            id="photo-1586773860418-d37222d8fce3"
            alt="Modern hospital architecture framed by greenery"
            className="hero-photo"
            position="center"
          />
          <div className="hero-image-caption">
            <span>Representative image · no partner implied</span>
            <span>01 — 04</span>
          </div>
          <div className="hero-stamp">
            <span>
              IN GOOD
              <br />
              HANDS
            </span>
            <span className="stamp-plus">M+</span>
          </div>
        </div>
        <a
          className="hero-scroll"
          href="#discover"
          aria-label="Scroll to explore"
        >
          <ArrowDown size={16} /> Scroll to explore
        </a>
      </section>

      <section className="discovery-band" id="discover">
        <div className="discovery-intro">
          <span className="micro-label">A thoughtful place to begin</span>
          <h2>
            What brings you
            <br />
            to India?
          </h2>
        </div>
        <form className="discovery-form" onSubmit={searchDirectory}>
          <SelectField
            label="Specialty"
            value={specialty}
            onChange={(event) => setSpecialty(event.target.value)}
          >
            <option value="">Choose a specialty</option>
            {specialties.map((item) => (
              <option key={item.name}>{item.name}</option>
            ))}
          </SelectField>
          <SelectField
            label="Preferred city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            <option value="">Any city</option>
            {[...new Set(hospitals.map((item) => item.city))].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </SelectField>
          <button
            className="search-submit"
            type="submit"
            aria-label="Search hospitals"
          >
            <ArrowUpRight size={21} />
          </button>
        </form>
        <p className="discovery-note">
          Directory profiles shown in this preview are demonstrations.
        </p>
      </section>

      <section className="section specialties-section">
        <div className="section-head-row">
          <SectionHeading
            eyebrow="Explore care"
            title="Begin with a specialty."
            copy="A useful starting point for exploring provider information and preparing the right questions."
          />
          <Link className="arrow-link" to="/treatments">
            All specialties <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="specialty-grid">
          {specialties.map((item, index) => {
            const Icon = specialtyIcons[index];
            return (
              <Link
                className="specialty-item"
                key={item.name}
                to={`/treatments?specialty=${encodeURIComponent(item.name)}`}
              >
                <span className="specialty-icon">
                  <Icon size={21} strokeWidth={1.5} />
                </span>
                <span className="specialty-name">{item.name}</span>
                <ArrowUpRight className="specialty-arrow" size={17} />
                <span className="specialty-index">0{index + 1}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="featured-section">
        <div className="section section-featured-inner">
          <div className="section-head-row">
            <SectionHeading
              eyebrow="The directory"
              title="Meet the possibilities."
              copy="Explore how provider details could be presented, with space for the questions that matter to you."
            />
            <Link className="arrow-link" to="/hospitals">
              Explore directory <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="hospital-grid">
            {hospitals.map((hospital, index) => (
              <article className="hospital-card" key={hospital.id}>
                <Link
                  to={`/hospitals/${hospital.id}`}
                  className="hospital-image-link"
                  aria-label={`View ${hospital.name} demonstration profile`}
                >
                  <Photo
                    id={hospital.image}
                    alt={hospital.imageAlt}
                    className="hospital-image"
                  />
                  <span className="image-count">ILLUSTRATIVE IMAGE</span>
                </Link>
                <div className="hospital-card-body">
                  <div className="hospital-meta">
                    <span>
                      <MapPin size={13} />
                      {hospital.city}
                    </span>
                    <span>DEMONSTRATION</span>
                  </div>
                  <h3>
                    <Link to={`/hospitals/${hospital.id}`}>
                      {hospital.name}
                    </Link>
                  </h3>
                  <p>{hospital.specialties.slice(0, 2).join(" · ")}</p>
                  <Link
                    className="card-arrow"
                    to={`/hospitals/${hospital.id}`}
                    aria-label={`View ${hospital.name}`}
                  >
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <DemoNote />
        </div>
      </section>

      <section className="section journey-section">
        <div className="journey-heading">
          <SectionHeading
            eyebrow="How MediBridge works"
            title="One journey. A little less to hold in your head."
            copy="A calmer structure for the practical details, from first question to travel planning."
          />
          <Button to="/how-it-works" variant="outline">
            See the full journey
          </Button>
        </div>
        <div className="journey-steps">
          {journey.map((step, index) => (
            <article className="journey-step" key={step.number}>
              <div className="step-top">
                <span>{step.number}</span>
                {index < journey.length - 1 && <span className="step-line" />}
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="assistant-section">
        <div className="assistant-copy">
          <Eyebrow light>Human-led, AI-assisted</Eyebrow>
          <h2>
            Helpful with the details.
            <br />
            <em>Never</em> the diagnosis.
          </h2>
          <p>
            Our proposed assistant helps explain platform steps, organize
            information and make complex quotations easier to read. Medical
            decisions always belong with qualified professionals.
          </p>
          <Button to="/ai-assistance" variant="gold">
            Meet the assistant
          </Button>
          <span className="assistant-caption">
            <Sparkles size={15} /> Administrative support, clearly in its place
          </span>
        </div>
        <div
          className="assistant-art"
          aria-label="Illustration of connected care coordination steps"
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core">
            <span>M+</span>
          </div>
          <div className="orbit-node node-top">
            <FileText size={18} />
            <span>Documents</span>
          </div>
          <div className="orbit-node node-right">
            <CalendarDays size={18} />
            <span>Appointments</span>
          </div>
          <div className="orbit-node node-bottom">
            <Plane size={18} />
            <span>Travel</span>
          </div>
          <div className="orbit-node node-left">
            <HeartPulse size={18} />
            <span>Care team</span>
          </div>
          <div className="art-caption">
            A connected journey,
            <br />
            with you at its center.
          </div>
        </div>
      </section>

      <section className="travel-section">
        <div className="travel-image">
          <Photo
            id="photo-1540541338287-41700207dee6"
            alt="Quiet, comfortable accommodation with natural light"
            className="travel-photo"
          />
          <span className="travel-image-tag">BEYOND THE APPOINTMENT</span>
        </div>
        <div className="travel-copy">
          <Eyebrow>Travel, thoughtfully considered</Eyebrow>
          <h2>The details around care matter, too.</h2>
          <p>
            Accommodation, arrival questions, local transport and language
            support can all shape a journey. Keep them on the planning list,
            without making promises on behalf of providers.
          </p>
          <div className="travel-checks">
            <span>
              <Check size={15} />
              Accommodation questions
            </span>
            <span>
              <Check size={15} />
              Airport and local transport
            </span>
            <span>
              <Check size={15} />
              Interpreter assistance
            </span>
            <span>
              <Check size={15} />
              Medical visa information
            </span>
          </div>
          <Button to="/travel" variant="outline">
            Explore travel support
          </Button>
        </div>
      </section>

      <section className="trust-section">
        <div className="trust-mark">
          <ShieldCheck size={33} strokeWidth={1.25} />
        </div>
        <div>
          <Eyebrow light>Clarity is a form of care</Eyebrow>
          <h2>
            Information to help you ask.
            <br />
            <em>Not</em> answers that decide for you.
          </h2>
          <p>
            Directory details are for exploration. Formal quotations come from
            providers. Clinical guidance comes from your qualified care team.
          </p>
        </div>
        <Link to="/faq" className="trust-link">
          Our commitment to transparency <ChevronRight size={18} />
        </Link>
      </section>

      <section className="section faq-preview">
        <div className="faq-preview-heading">
          <SectionHeading
            eyebrow="A few first questions"
            title="A clear answer is a good start."
          />
          <Link className="arrow-link" to="/faq">
            Visit the FAQs <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="faq-preview-list">
          <details>
            <summary>
              Does MediBridge provide medical treatment or clinical advice?
              <ChevronRight />
            </summary>
            <p>
              No. MediBridge is a coordination concept. Diagnosis, treatment
              decisions and medical advice belong to qualified healthcare
              professionals.
            </p>
          </details>
          <details>
            <summary>
              Are directory profiles verified hospital partners?
              <ChevronRight />
            </summary>
            <p>
              No. Profiles shown in this Phase 1 preview are fictional
              demonstrations. They do not represent real providers, partnerships
              or credential verification.
            </p>
          </details>
          <details>
            <summary>
              Are costs shown on this site formal quotations?
              <ChevronRight />
            </summary>
            <p>
              No prices are shown in this preview. Any future indicative
              estimate must be clearly distinguished from a formal quotation
              issued by a provider.
            </p>
          </details>
        </div>
      </section>

      <section className="closing-cta">
        <div>
          <Eyebrow light>Your next step, at your pace</Eyebrow>
          <h2>
            A more considered way
            <br />
            to begin.
          </h2>
        </div>
        <div className="closing-actions">
          <p>
            Explore the directory or learn how the journey is designed to work.
          </p>
          <Button to="/hospitals" variant="gold">
            Explore hospitals
          </Button>
          <Link to="/contact" className="text-link-light">
            Talk to our team <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

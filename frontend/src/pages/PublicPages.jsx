import "./PublicPages.css";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  FileText,
  HeartPulse,
  MapPin,
  Plane,
  Search,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import Hero from "../components/layout/Hero.jsx";
import Card from "../components/common/Card.jsx";
import { hospitals, treatments } from "../data/mockData.js";

export function PublicLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function HomePage() {
  return (
    <>
      <Hero
        eyebrow="International healthcare coordination"
        title="Your Journey to Better Healthcare Begins in India."
        text="Discover trusted hospitals, connect with experienced doctors and coordinate your entire medical journey in India — all through one connected platform."
      />
      <section className="trust-strip" aria-label="Platform capabilities">
        {[
          [
            "01",
            "Hospital discovery",
            "Explore illustrative provider profiles",
          ],
          ["02", "International assistance", "Plan the patient journey"],
          ["03", "Enquiry coordination", "Organize questions and quotations"],
          ["04", "End-to-end support", "Keep travel details together"],
        ].map((item) => (
          <div key={item[0]}>
            <span>{item[0]}</span>
            <div>
              <strong>{item[1]}</strong>
              <p>{item[2]}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">
            <span />
            Why choose MediBridge
          </p>
          <h2>One place for the practical details.</h2>
        </div>
        <div className="benefit-grid">
          {[
            [
              Search,
              "Hospital discovery",
              "Compare specialty and location profiles without losing the context.",
            ],
            [
              FileText,
              "Transparent estimates",
              "Understand sample estimate components before formal provider review.",
            ],
            [
              Stethoscope,
              "Doctor coordination",
              "Organize consultation questions and available appointments.",
            ],
            [
              Plane,
              "Travel assistance",
              "Keep visa, accommodation and arrival planning in one checklist.",
            ],
          ].map(([Icon, title, text]) => (
            <article key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section sand-section">
        <div className="section-head-row">
          <div className="section-heading">
            <p className="eyebrow">
              <span />
              Featured hospitals
            </p>
            <h2>Explore care in leading Indian cities.</h2>
          </div>
          <Link className="arrow-link" to="/hospitals">
            View all hospitals <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="hospital-grid">
          {hospitals.slice(0, 4).map((hospital) => (
            <Card key={hospital.id} hospital={hospital} />
          ))}
        </div>
        <p className="demo-note">
          Demonstration hospital records only. No real partnership or
          accreditation is implied.
        </p>
      </section>
      <section className="section">
        <div className="section-head-row">
          <div className="section-heading">
            <p className="eyebrow">
              <span />
              Popular treatments
            </p>
            <h2>Start with the care you are exploring.</h2>
          </div>
          <Link className="arrow-link" to="/treatments">
            All treatments <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="treatment-grid">
          {treatments.map((treatment) => (
            <Card key={treatment.id} treatment={treatment} />
          ))}
        </div>
      </section>
      <section className="journey-section section">
        <div className="section-heading">
          <p className="eyebrow eyebrow-light">
            <span />
            How it works
          </p>
          <h2>A clear four-step journey.</h2>
        </div>
        <div className="journey-grid">
          {[
            [
              "Register and Submit",
              "Share your enquiry, preferences and general coordination needs.",
            ],
            [
              "Discover and Compare",
              "Review profiles and sample quotation components.",
            ],
            [
              "Consult and Coordinate",
              "Organize doctor discussions and travel planning.",
            ],
            [
              "Recover and Follow Up",
              "Keep recovery notes and follow-up appointments in view.",
            ],
          ].map(([title, text], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section ai-section">
        <div>
          <p className="eyebrow">
            <span />
            AI capabilities
          </p>
          <h2>Administrative help, not clinical advice.</h2>
          <p>
            The demo assistant can organize journey questions, explain quotation
            fields and help prepare documents for review.
          </p>
          <Link className="button button-dark" to="/ai-assistant">
            Explore AI Assistant <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="ai-feature-list">
          {[
            "AI Medical Travel Assistant",
            "Medical Document Organizer",
            "Smart Hospital Search",
            "AI Quotation Explanation",
            "Multilingual Patient Support",
          ].map((text) => (
            <div key={text}>
              <Check size={16} />
              {text}
            </div>
          ))}
        </div>
      </section>
      <section className="travel-section">
        <img
          src="/images/travel-accommodation.jpg"
          alt="Illustrative comfortable accommodation for a medical journey"
        />
        <div>
          <p className="eyebrow">
            <span />
            Travel coordination
          </p>
          <h2>Plan the details beyond the hospital.</h2>
          <p>
            Use the travel checklist to prepare questions about medical visa
            requirements, accommodation, airport pickup, local transportation
            and interpreter assistance.
          </p>
          <Link className="button button-outline" to="/travel">
            Explore Travel Support <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="section testimonial-section">
        <div className="section-heading">
          <p className="eyebrow">
            <span />
            Patient perspective
          </p>
          <h2>Designed around clarity and confidence.</h2>
        </div>
        <blockquote>
          “The proposed journey view made it easier to organize documents,
          questions and travel details in one place.”
          <cite>Fictional sample testimonial — for demonstration only</cite>
        </blockquote>
      </section>
      <section className="section faq-section">
        <div className="section-heading">
          <p className="eyebrow">
            <span />
            Frequently asked questions
          </p>
          <h2>Clear answers before your first step.</h2>
        </div>
        {[
          [
            "Does MediBridge provide medical treatment?",
            "No. MediBridge is an administrative coordination concept. Diagnosis and treatment decisions remain with qualified healthcare professionals.",
          ],
          [
            "Are hospital profiles verified?",
            "No. Current hospital profiles are fictional demonstration records and do not imply partnerships or accreditation.",
          ],
          [
            "Are the cost figures quotations?",
            "No. All costs on this demo are illustrative ranges and are not formal offers from hospitals.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronRight size={18} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <section className="closing-cta">
        <div>
          <p className="eyebrow eyebrow-light">
            <span />
            Your next step
          </p>
          <h2>Your Healthcare Journey Deserves Better Coordination.</h2>
        </div>
        <div>
          <p>
            Explore the demonstration platform and prepare for a more organized
            conversation with qualified providers.
          </p>
          <Link className="button button-gold" to="/register">
            Start Your Journey <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

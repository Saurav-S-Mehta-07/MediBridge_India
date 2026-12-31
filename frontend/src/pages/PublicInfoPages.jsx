import "./PublicInfoPages.css";
import { ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A patient-first coordination platform."
        text="MediBridge is built to reduce the administrative distance between international patients and the practical details of care in India."
      />
      <section className="section info-layout">
        <div>
          <p className="eyebrow">
            <span />
            Our mission
          </p>
          <h2>Make complex medical journeys easier to understand.</h2>
        </div>
        <div>
          <h3>The problem</h3>
          <p>
            Patients often manage scattered documents, repeated questions,
            uncertain estimates and disconnected travel arrangements.
          </p>
          <h3>Our proposed solution</h3>
          <p>
            A single, clear coordination experience for hospital discovery,
            enquiry organization, quotation comparison and travel planning.
          </p>
          <h3>Patient-first approach</h3>
          <p>
            Clinical decisions stay with qualified professionals. Clear
            disclaimers, informed choices and privacy-conscious design guide the
            platform.
          </p>
        </div>
      </section>
      <section className="section sand-section">
        <div className="section-heading">
          <p className="eyebrow">
            <span />
            Platform capabilities
          </p>
          <h2>Built around coordination.</h2>
        </div>
        <div className="capability-grid">
          {[
            "Hospital discovery",
            "Treatment enquiries",
            "Quotation comparison",
            "Document organization",
            "Travel checklists",
            "Administrative AI support",
          ].map((x) => (
            <article key={x}>
              <Check size={17} />
              <h3>{x}</h3>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
export function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="Eight steps, one organized journey."
        text="From registration to follow-up, MediBridge provides a clear administrative framework."
      />
      <section className="section timeline">
        {[
          "Patient registration",
          "Medical document submission",
          "Hospital discovery",
          "Quotation comparison",
          "Doctor consultation coordination",
          "Visa and travel assistance",
          "Treatment coordination",
          "Recovery and follow-up",
        ].map((title, index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>
                {
                  [
                    "Create your demo profile.",
                    "Prepare records for qualified review.",
                    "Explore illustrative hospital options.",
                    "Understand sample cost components.",
                    "Organize questions and timing.",
                    "Prepare documentation and travel questions.",
                    "Coordinate the practical timeline.",
                    "Keep follow-up and recovery details together.",
                  ][index]
                }
              </p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
export function TravelPage() {
  return (
    <>
      <PageHero
        eyebrow="Travel coordination"
        title="Plan the journey around care."
        text="Prepare for visa questions, accommodation, airport pickup, local transportation and interpretation support."
      />
      <section className="section travel-grid">
        {[
          [
            "Medical visa information",
            "Medical visa guidance varies by nationality and travel purpose. Consult official sources and qualified advisers.",
          ],
          [
            "Accommodation",
            "Create a shortlist of stay options near the preferred hospital and clarify cancellation terms.",
          ],
          [
            "Airport pickup",
            "Prepare pickup confirmation details and a secure, agreed contact process.",
          ],
          [
            "Local transportation",
            "Plan routes between accommodation, hospital and essential services.",
          ],
          [
            "Interpreter assistance",
            "Identify language needs before appointments and confirm interpreter availability.",
          ],
        ].map(([title, text]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
export function AiAssistantPage() {
  return (
    <>
      <PageHero
        eyebrow="Demo AI assistant"
        title="Helpful coordination. Clear boundaries."
        text="This frontend demonstration provides deterministic administrative sample responses. It does not use an external AI API or provide medical advice."
      />
      <section className="section chat-layout">
        <div className="chat-window">
          <div className="chat-header">
            <div>
              <strong>MediBridge Assistant</strong>
              <span>Administrative demo</span>
            </div>
            <button data-clear-chat>Clear conversation</button>
          </div>
          <div className="chat-messages" data-chat-messages>
            <div className="chat-bubble assistant">
              Hello. I can help with hospital search, enquiry preparation,
              travel checklists and understanding sample quotation fields.
            </div>
            <div className="suggested-prompts">
              <button data-prompt="How do I compare quotations?">
                How do I compare quotations?
              </button>
              <button data-prompt="What documents should I prepare?">
                What documents should I prepare?
              </button>
              <button data-prompt="What travel details should I plan?">
                What travel details should I plan?
              </button>
            </div>
          </div>
          <form className="chat-form" data-chat-form>
            <input
              name="message"
              aria-label="Message"
              placeholder="Ask an administrative question"
              required
            />
            <button type="submit">
              Send <ArrowUpRight size={16} />
            </button>
          </form>
        </div>
        <aside className="chat-disclaimer">
          <h3>What this demo can do</h3>
          {[
            "Explain platform navigation",
            "Organize document checklists",
            "Outline travel questions",
            "Clarify sample quotation categories",
          ].map((x) => (
            <p key={x}>
              <Check size={16} />
              {x}
            </p>
          ))}
          <p className="safety-copy">
            The assistant does not diagnose, prescribe, recommend treatment or
            provide official quotations.
          </p>
        </aside>
      </section>
    </>
  );
}
export function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation."
        text="Use this demo form to explore the enquiry experience. Do not enter sensitive medical or financial information."
      />
      <section className="section contact-layout">
        <aside>
          <h2>Contact information</h2>
          <p>
            <Mail size={17} /> hello@medibridge-demo.example
          </p>
          <p>
            <Phone size={17} /> +91 00000 00000
          </p>
          <p>
            <MapPin size={17} /> New Delhi, India
          </p>
          <small>Demonstration contact details only.</small>
        </aside>
        <form className="contact-form" data-demo-form>
          <div className="form-grid">
            <label>
              Full name
              <input name="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <label>
              Country
              <input name="country" required />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" />
            </label>
            <label className="full">
              Subject
              <select name="subject">
                <option>Hospital discovery</option>
                <option>Treatment enquiry</option>
                <option>Travel coordination</option>
                <option>Platform feedback</option>
              </select>
            </label>
            <label className="full">
              Message
              <textarea name="message" required minLength="10" />
            </label>
          </div>
          <button className="button button-primary" type="submit">
            Send Demo Enquiry <ArrowUpRight size={16} />
          </button>
          <p className="form-success" data-form-success role="status" hidden>
            Thank you. This is a frontend demonstration; no message was
            transmitted or stored.
          </p>
        </form>
      </section>
    </>
  );
}
export function NotFoundPage() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>Page not found</h1>
      <p>The page you requested is not part of this demonstration.</p>
      <Link className="button button-primary" to="/">
        Return home
      </Link>
    </section>
  );
}
export function PrivacyPage() {
  return (
    <InfoLegal
      title="Privacy Policy"
      text="This frontend demonstration does not collect, transmit or store real patient information. Do not enter sensitive personal or medical data. A production service would require appropriate notices, consent flows, retention controls and legal review."
    />
  );
}
export function TermsPage() {
  return (
    <InfoLegal
      title="Terms of Use"
      text="This website demonstrates a proposed healthcare coordination experience. It does not provide medical advice, diagnosis, provider verification, formal quotations, visa decisions or travel bookings."
    />
  );
}

function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <p className="eyebrow eyebrow-light">
        <span />
        {eyebrow}
      </p>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}
function InfoLegal({ title, text }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text={text} />
      <section className="section legal-copy">
        <p>{text}</p>
        <p>
          Hospital, patient and pricing records displayed throughout this demo
          are illustrative. Medical decisions remain with qualified healthcare
          professionals.
        </p>
      </section>
    </>
  );
}

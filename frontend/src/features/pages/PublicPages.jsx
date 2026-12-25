import {
  ArrowRight,
  ArrowUpRight,
  CircleAlert,
  ShieldCheck,
} from "lucide-react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { publicPages, specialties } from "../../app/data.js";
import {
  Button,
  DemoNote,
  Eyebrow,
  Photo,
} from "../../components/ui/Primitives.jsx";

export function PublicPage() {
  const location = useLocation();
  const page = publicPages[location.pathname];
  const [params, setParams] = useSearchParams();
  if (!page) return <NotFoundPage />;
  const selectedSpecialty = params.get("specialty");
  const faq = location.pathname === "/faq";
  const treatment = location.pathname === "/treatments";
  return (
    <div className="public-page">
      <section className="public-hero">
        <div className="public-hero-copy">
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
        </div>
        {page.image && (
          <Photo id={page.image} alt={page.alt} className="public-hero-image" />
        )}
      </section>
      {treatment && (
        <section className="section treatment-directory">
          <div className="specialty-filter" aria-label="Filter specialties">
            <button
              className={!selectedSpecialty ? "is-active" : ""}
              onClick={() => setParams({})}
            >
              All specialties
            </button>
            {specialties.map((item) => (
              <button
                key={item.name}
                className={selectedSpecialty === item.name ? "is-active" : ""}
                onClick={() => setParams({ specialty: item.name })}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="treatment-grid">
            {specialties
              .filter(
                (item) => !selectedSpecialty || item.name === selectedSpecialty,
              )
              .map((item, index) => (
                <article key={item.name} className="treatment-item">
                  <span className="treatment-number">0{index + 1}</span>
                  <h2>{item.name}</h2>
                  <p>
                    {item.description} This entry is informational and does not
                    indicate clinical suitability or provider availability.
                  </p>
                  <Link
                    className="arrow-link"
                    to={`/hospitals?specialty=${encodeURIComponent(item.name)}`}
                  >
                    Explore directory <ArrowUpRight size={16} />
                  </Link>
                </article>
              ))}
          </div>
        </section>
      )}
      {faq ? (
        <section className="section faq-page-content">
          <div className="faq-full-list">
            <details open>
              <summary>
                What is MediBridge India?<span>+</span>
              </summary>
              <p>
                A proposed coordination platform to help international patients
                organize provider discovery, treatment enquiries, quotation
                information and travel details in India.
              </p>
            </details>
            <details>
              <summary>
                Does the platform provide medical advice?<span>+</span>
              </summary>
              <p>
                No. It is for administrative and coordination support. Consult
                qualified healthcare professionals for diagnosis, treatment
                options and clinical decisions.
              </p>
            </details>
            <details>
              <summary>
                Are hospital and doctor listings real or verified?<span>+</span>
              </summary>
              <p>
                No. Profiles in this Phase 1 preview are fictional
                demonstrations. No partnership or credential verification is
                implied.
              </p>
            </details>
            <details>
              <summary>
                Can I request a treatment quotation here?<span>+</span>
              </summary>
              <p>
                Not yet. Enquiry and quotation workflows are planned for a
                future phase and are not connected in this preview.
              </p>
            </details>
            <details>
              <summary>
                Does MediBridge arrange medical visas or travel bookings?
                <span>+</span>
              </summary>
              <p>
                No. Visa decisions are made by the relevant authorities, and
                bookings are made by authorized travel providers. The platform
                may later help organize questions and requests.
              </p>
            </details>
            <details>
              <summary>
                Can I upload my medical reports?<span>+</span>
              </summary>
              <p>
                No. Document upload and storage have not been implemented. Do
                not enter real health information in this demonstration.
              </p>
            </details>
          </div>
          <aside className="faq-aside">
            <ShieldCheck size={26} />
            <h2>Clear boundaries build trust.</h2>
            <p>
              Explore a coordination concept that keeps clinical decisions with
              your care team.
            </p>
            <Link className="arrow-link" to="/about">
              About MediBridge <ArrowUpRight size={16} />
            </Link>
          </aside>
        </section>
      ) : (
        <section
          className={`section prose-section${page.image ? " prose-with-image" : ""}`}
        >
          <div className="prose-copy">
            {page.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {location.pathname === "/about" && (
              <Button to="/how-it-works" variant="outline">
                See how it works
              </Button>
            )}
            {location.pathname === "/how-it-works" && (
              <div className="journey-compact">
                {[
                  "Share your enquiry",
                  "Explore directory information",
                  "Review provider responses",
                  "Coordinate practical details",
                ].map((step, index) => (
                  <div key={step}>
                    <span>0{index + 1}</span>
                    <strong>{step}</strong>
                  </div>
                ))}
              </div>
            )}
            {location.pathname === "/travel" && (
              <div className="official-source">
                <strong>Visa information</strong>
                <p>
                  For current requirements and applications, consult the
                  official Indian Visa Online portal.
                </p>
                <a
                  href="https://indianvisaonline.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Indian Visa Online <ArrowUpRight size={14} />
                </a>
              </div>
            )}
            {location.pathname === "/contact" && (
              <Button to="/register" variant="teal">
                Explore the demo <ArrowUpRight size={16} />
              </Button>
            )}
          </div>
          {page.image && (
            <aside className="prose-side-note">
              <span>OUR APPROACH</span>
              <strong>
                Coordination helps organize the journey. It does not replace the
                people responsible for care.
              </strong>
              <Link to="/faq">
                Read the FAQs <ArrowRight size={15} />
              </Link>
            </aside>
          )}
          {location.pathname === "/privacy" && (
            <div className="legal-note">
              <CircleAlert size={18} />
              <p>
                This page is an informational placeholder, not a production
                privacy notice or legal advice.
              </p>
            </div>
          )}
          {location.pathname === "/terms" && (
            <div className="legal-note">
              <CircleAlert size={18} />
              <p>
                Production terms require review before launch or collection of
                personal information.
              </p>
            </div>
          )}
        </section>
      )}
      {treatment && (
        <div className="section treatment-disclaimer">
          <DemoNote>
            Specialty categories are illustrative and do not establish clinical
            suitability or provider availability.
          </DemoNote>
        </div>
      )}
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="not-found">
      <Eyebrow>Page not found</Eyebrow>
      <h1>
        That path isn’t
        <br />
        <em>on this journey.</em>
      </h1>
      <p>The page may have moved, or the address might be incomplete.</p>
      <Button to="/" variant="dark">
        Return home
      </Button>
    </div>
  );
}

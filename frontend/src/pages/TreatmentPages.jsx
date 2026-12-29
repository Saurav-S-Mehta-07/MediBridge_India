import { ArrowUpRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../components/common/Card.jsx";
import { hospitals, treatments } from "../data/mockData.js";

export function TreatmentsPage() {
  const params = new URLSearchParams(window.location.search);
  const search = (params.get("search") || "").toLowerCase();
  const specialty = params.get("specialty") || "";
  const results = treatments.filter(
    (t) =>
      (!search ||
        `${t.name} ${t.description}`.toLowerCase().includes(search)) &&
      (!specialty || t.specialty === specialty),
  );
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow eyebrow-light">
          <span />
          Treatment discovery
        </p>
        <h1>Explore specialty areas.</h1>
        <p>
          Use these descriptions as a starting point for questions. They are not
          medical recommendations or diagnosis.
        </p>
      </section>
      <section className="directory-section">
        <form className="directory-toolbar" method="get">
          <label className="search-field">
            Search
            <input
              name="search"
              defaultValue={params.get("search") || ""}
              placeholder="Treatment or description"
            />
          </label>
          <label>
            Specialty
            <select name="specialty" defaultValue={specialty}>
              <option value="">All specialties</option>
              {[
                "Cardiology",
                "Orthopaedics",
                "Oncology",
                "Neurology",
                "Plastic Surgery",
                "Transplant Medicine",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <button className="button button-primary" type="submit">
            Apply
          </button>
        </form>
        {results.length ? (
          <div className="treatment-grid treatment-page-grid">
            {results.map((t) => (
              <Card treatment={t} key={t.id} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={22} />
            <h2>No treatments match.</h2>
            <Link className="button button-outline" to="/treatments">
              Clear filters
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

export function TreatmentDetailPage() {
  const id = window.location.pathname.split("/").filter(Boolean).pop();
  const treatment = treatments.find((t) => t.id === id);
  if (!treatment)
    return (
      <section className="empty-state">
        <h1>Treatment not found</h1>
        <Link className="button button-outline" to="/treatments">
          Back to treatments
        </Link>
      </section>
    );
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow eyebrow-light">
          <span />
          {treatment.specialty}
        </p>
        <h1>{treatment.name}</h1>
        <p>{treatment.description}</p>
      </section>
      <section className="detail-layout">
        <article>
          <p className="eyebrow">
            <span />
            Treatment overview
          </p>
          <h2>What the coordination journey may include</h2>
          <ol className="numbered-list">
            {treatment.journey.map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
          <h3>Indicative cost</h3>
          <p>{treatment.cost}</p>
          <p className="detail-disclaimer">
            Illustrative only. This is not a formal hospital quotation or an
            indication of medical suitability or guaranteed savings.
          </p>
        </article>
        <aside className="detail-cta">
          <h3>Find a related hospital</h3>
          <p>
            Review fictional profiles and prepare questions for qualified
            providers.
          </p>
          <Link className="button button-primary" to="/hospitals">
            Find Hospitals <ArrowUpRight size={16} />
          </Link>
          <Link className="text-link" to="/patient/enquiries">
            Submit an Enquiry <ArrowUpRight size={15} />
          </Link>
        </aside>
      </section>
      <section className="section sand-section">
        <div className="section-heading">
          <p className="eyebrow">
            <span />
            Related hospitals
          </p>
          <h2>Explore possible settings.</h2>
        </div>
        <div className="hospital-grid">
          {hospitals.slice(0, 3).map((h) => (
            <Card hospital={h} key={h.id} />
          ))}
        </div>
      </section>
    </>
  );
}

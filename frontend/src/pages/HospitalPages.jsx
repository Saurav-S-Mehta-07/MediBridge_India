import "./HospitalPages.css";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../components/common/Card.jsx";
import { hospitals } from "../data/mockData.js";

export function HospitalsPage() {
  const params = new URLSearchParams(window.location.search);
  const search = (params.get("search") || "").toLowerCase();
  const city = params.get("city") || "";
  const specialty = params.get("specialty") || "";
  const sort = params.get("sort") || "name";
  let results = hospitals.filter(
    (h) =>
      (!search ||
        `${h.name} ${h.city} ${h.specialties.join(" ")}`
          .toLowerCase()
          .includes(search)) &&
      (!city || h.city === city) &&
      (!specialty || h.specialties.includes(specialty)),
  );
  results = [...results].sort((a, b) =>
    sort === "city"
      ? a.city.localeCompare(b.city)
      : a.name.localeCompare(b.name),
  );
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow eyebrow-light">
          <span />
          Hospital discovery
        </p>
        <h1>Find a care setting for your questions.</h1>
        <p>
          Browse fictional demonstration profiles. This directory does not
          verify real providers or partnerships.
        </p>
      </section>
      <section className="directory-section">
        <form className="directory-toolbar" method="get">
          <label className="search-field">
            Search
            <input
              name="search"
              defaultValue={params.get("search") || ""}
              placeholder="Hospital, city or specialty"
            />
          </label>
          <label>
            City
            <select name="city" defaultValue={city}>
              <option value="">All cities</option>
              {[...new Set(hospitals.map((h) => h.city))].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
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
                "Cosmetic Surgery",
                "Organ Transplantation",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Sort
            <select name="sort" defaultValue={sort}>
              <option value="name">Name</option>
              <option value="city">City</option>
            </select>
          </label>
          <button className="button button-primary" type="submit">
            Apply
          </button>
        </form>
        {results.length ? (
          <div className="hospital-grid directory-grid">
            {results.map((h) => (
              <Card hospital={h} key={h.id} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No demonstration profiles match.</h2>
            <p>Clear or change the filters.</p>
            <Link className="button button-outline" to="/hospitals">
              Clear filters
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

export function HospitalDetailPage() {
  const id = window.location.pathname.split("/").filter(Boolean).pop();
  const hospital = hospitals.find((h) => h.id === id);
  if (!hospital)
    return (
      <section className="empty-state">
        <h1>Hospital profile not found</h1>
        <Link className="button button-outline" to="/hospitals">
          Back to hospitals
        </Link>
      </section>
    );
  return (
    <>
      <section className="detail-hero">
        <img
          src={hospital.image}
          alt={`Illustrative setting for ${hospital.name}`}
        />
        <div>
          <Link className="back-link" to="/hospitals">
            <ArrowLeft size={16} />
            Back to directory
          </Link>
          <p className="demo-badge">Demonstration profile — not verified</p>
          <h1>{hospital.name}</h1>
          <p>
            <MapPin size={16} />
            {hospital.city}, India
          </p>
        </div>
      </section>
      <section className="detail-layout">
        <article>
          <p className="eyebrow">
            <span />
            Hospital overview
          </p>
          <h2>{hospital.description}</h2>
          <h3>Facilities</h3>
          <div className="tag-list">
            {hospital.facilities.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <h3>Specialities</h3>
          <div className="tag-list">
            {hospital.specialties.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <h3>Illustrative doctor profiles</h3>
          <p>{hospital.doctors.join(" · ")}</p>
          <p className="detail-disclaimer">
            Names are fictional examples and do not represent real medical
            practitioners.
          </p>
        </article>
        <aside className="detail-cta">
          <h3>Start an enquiry</h3>
          <p>
            Prepare an administrative enquiry with no clinical diagnosis or
            sensitive information.
          </p>
          <Link className="button button-primary" to="/patient/enquiries">
            Create Enquiry <ArrowUpRight size={16} />
          </Link>
        </aside>
      </section>
      <section className="section sand-section">
        <div className="section-head-row">
          <div className="section-heading">
            <p className="eyebrow">
              <span />
              Related hospitals
            </p>
            <h2>Continue exploring.</h2>
          </div>
        </div>
        <div className="hospital-grid">
          {hospitals
            .filter((h) => h.id !== hospital.id)
            .slice(0, 3)
            .map((h) => (
              <Card hospital={h} key={h.id} />
            ))}
        </div>
      </section>
    </>
  );
}

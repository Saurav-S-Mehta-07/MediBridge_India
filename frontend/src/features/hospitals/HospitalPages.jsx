import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { specialties } from "../../app/data.js";
import { api } from "../../services/api.js";
import {
  Button,
  DemoNote,
  Eyebrow,
  Photo,
  SelectField,
} from "../../components/ui/Primitives.jsx";

export function HospitalsPage() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const specialty = params.get("specialty") || "";
  const city = params.get("city") || "";
  const results = useMemo(
    () =>
      hospitals.filter(
        (hospital) =>
          (!specialty || hospital.specialties.includes(specialty)) &&
          (!city || hospital.city === city) &&
          (!search ||
            `${hospital.name} ${hospital.city} ${hospital.specialties.join(" ")}`
              .toLowerCase()
              .includes(search.toLowerCase())),
      ),
    [specialty, city, search],
  );
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api
      .get("/api/v1/hospitals", {
        params: { page: 1, limit: 100, search, specialty, city },
      })
      .then(({ data }) => active && setHospitals(data.data))
      .catch(
        (failure) =>
          active && setError(failure.message || "Unable to load hospitals"),
      )
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [search, specialty, city]);

  function updateParam(key, value) {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next);
  }

  return (
    <div className="directory-page">
      <div className="directory-hero">
        <Eyebrow light>Provider directory</Eyebrow>
        <h1>
          Explore care
          <br />
          <em>with curiosity.</em>
        </h1>
        <p>
          Browse illustrative provider profiles and specialty information. Every
          profile here is a fictional demonstration, not a verified hospital or
          partnership.
        </p>
      </div>
      <div className="directory-content">
        <div className="directory-toolbar">
          <label className="search-box">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, city or specialty"
              aria-label="Search hospitals"
            />
          </label>
          <SelectField
            label="Specialty"
            value={specialty}
            onChange={(event) => updateParam("specialty", event.target.value)}
          >
            <option value="">All specialties</option>
            {specialties.map((item) => (
              <option key={item.name}>{item.name}</option>
            ))}
          </SelectField>
          <SelectField
            label="City"
            value={city}
            onChange={(event) => updateParam("city", event.target.value)}
          >
            <option value="">All cities</option>
            {[...new Set(hospitals.map((item) => item.city))].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </SelectField>
          <span className="result-count">
            <SlidersHorizontal size={15} />
            {results.length} demo profiles
          </span>
        </div>
        {loading ? (
          <div className="empty-state">
            <h2>Loading profiles...</h2>
          </div>
        ) : error ? (
          <div className="empty-state">
            <h2>Unable to load profiles</h2>
            <p>{error}</p>
          </div>
        ) : results.length ? (
          <div className="directory-grid">
            {results.map((hospital) => (
              <article className="directory-card" key={hospital.id}>
                <Link to={`/hospitals/${hospital.slug}`}>
                  <Photo
                    id="photo-1586773860418-d37222d8fce3"
                    alt={`Hospital exterior for ${hospital.name}`}
                    className="directory-image"
                  />
                </Link>
                <div className="directory-card-body">
                  <span className="listing-demo">
                    {hospital.isDemo
                      ? "DEMONSTRATION PROFILE"
                      : "PROVIDER PROFILE"}
                  </span>
                  <h2>
                    <Link to={`/hospitals/${hospital.slug}`}>
                      {hospital.name}
                    </Link>
                  </h2>
                  <p className="listing-location">
                    <MapPin size={14} />
                    {hospital.city}
                  </p>
                  <p>{hospital.description}</p>
                  <div className="tag-list">
                    {hospital.specialties.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <Link
                    className="arrow-link"
                    to={`/hospitals/${hospital.slug}`}
                  >
                    View profile <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={23} />
            <h2>No profiles match yet</h2>
            <p>Try another city or specialty.</p>
            <button
              className="text-button"
              onClick={() => {
                setSearch("");
                setParams({});
              }}
            >
              Clear filters
            </button>
          </div>
        )}
        <DemoNote />
      </div>
    </div>
  );
}

export function HospitalDetailPage() {
  const { hospitalId } = useParams();
  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api
      .get(`/api/v1/hospitals/${hospitalId}`)
      .then(({ data }) => active && setHospital(data.data))
      .catch(
        (failure) =>
          active && setError(failure.message || "Unable to load hospital"),
      )
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [hospitalId]);
  if (loading)
    return (
      <div className="empty-state">
        <h2>Loading profile...</h2>
      </div>
    );
  if (error || !hospital)
    return (
      <div className="empty-state">
        <h2>Profile not found</h2>
        <p>{error || "This hospital profile may not exist."}</p>
        <Button to="/hospitals" variant="outline">
          Back to directory
        </Button>
      </div>
    );
  return (
    <div className="detail-page">
      <div className="detail-hero">
        <Photo
          id={hospital.image}
          alt={hospital.imageAlt}
          className="detail-cover"
        />
        <div className="detail-hero-overlay">
          <Link to="/hospitals" className="back-link">
            ← Back to directory
          </Link>
          <span className="listing-demo">
            DEMONSTRATION PROFILE · NOT VERIFIED
          </span>
          <h1>{hospital.name}</h1>
          <p>
            <MapPin size={16} />
            {hospital.city}, India
          </p>
        </div>
      </div>
      <div className="detail-layout">
        <div className="detail-main">
          <Eyebrow>About this profile</Eyebrow>
          <h2>A directory concept, shown in context.</h2>
          <p>
            {hospital.description} This fictional entry does not represent a
            real facility, partnership or credential review.
          </p>
          <h3>Specialty areas</h3>
          <div className="tag-list">
            {hospital.specialties.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="disclosure-panel">
            <strong>About provider information</strong>
            <p>
              Services, clinicians, availability, facilities and credentials are
              not confirmed by this demonstration. Please verify directly with
              providers and your care team.
            </p>
          </div>
        </div>
        <aside className="detail-aside">
          <span className="listing-demo">DEMO DIRECTORY ENTRY</span>
          <h3>Interested in learning more?</h3>
          <p>
            In a future release, patients will be able to submit an enquiry and
            request information from participating providers.
          </p>
          <Button to="/register" variant="teal">
            Create an account
          </Button>
          <p className="aside-footnote">
            This preview does not contact a hospital.
          </p>
        </aside>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { ArrowUpRight, Search, UserRound } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../services/api.js";
import {
  Button,
  DemoNote,
  Eyebrow,
  Photo,
} from "../../components/ui/Primitives.jsx";

export function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api
      .get("/api/v1/doctors", { params: { search, limit: 100 } })
      .then(({ data }) => active && setDoctors(data.data))
      .catch(
        (failure) =>
          active && setError(failure.message || "Unable to load doctors"),
      )
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [search]);
  const results = doctors;
  return (
    <div className="directory-page">
      <div className="directory-hero">
        <Eyebrow light>Clinician directory</Eyebrow>
        <h1>
          Meet the people
          <br />
          <em>behind care.</em>
        </h1>
        <p>
          Browse published clinician profiles. Demonstration status and
          verification status are shown explicitly.
        </p>
      </div>
      <div className="directory-content">
        <label className="search-box doctor-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name or specialty"
            aria-label="Search doctors"
          />
        </label>
        {loading ? (
          <div className="empty-state">
            <p>Loading profiles...</p>
          </div>
        ) : error ? (
          <div className="empty-state">
            <p>{error}</p>
          </div>
        ) : (
          <>
            <div className="doctor-grid">
              {results.map((doctor) => (
                <article className="doctor-card" key={doctor.id}>
                  <Link to={`/doctors/${doctor.id}`}>
                    <Photo
                      id="photo-1559839734-2b71ea197ec2"
                      alt={`Portrait for ${doctor.name}`}
                      className="doctor-image"
                    />
                  </Link>
                  <div className="doctor-card-info">
                    <span className="listing-demo">
                      {doctor.isDemo
                        ? "DEMONSTRATION PROFILE"
                        : "PUBLISHED PROFILE"}
                    </span>
                    <h2>
                      <Link to={`/doctors/${doctor.id}`}>{doctor.name}</Link>
                    </h2>
                    <p>{doctor.specialty}</p>
                    <span className="doctor-hospital">
                      <UserRound size={14} />
                      {typeof doctor.hospital === "object"
                        ? doctor.hospital.name
                        : "Hospital association"}{" "}
                    </span>
                    <Link
                      className="card-arrow"
                      to={`/doctors/${doctor.id}`}
                      aria-label={`View ${doctor.name}`}
                    >
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            {!results.length && (
              <div className="empty-state">
                <p>No profiles match that search.</p>
              </div>
            )}
          </>
        )}
        <DemoNote />
      </div>
    </div>
  );
}

export function DoctorDetailPage() {
  const { doctorId } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api
      .get(`/api/v1/doctors/${doctorId}`)
      .then(({ data }) => active && setDoctor(data.data))
      .catch(
        (failure) =>
          active && setError(failure.message || "Unable to load doctor"),
      )
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [doctorId]);
  if (loading)
    return (
      <div className="empty-state">
        <h2>Loading profile...</h2>
      </div>
    );
  if (error || !doctor)
    return (
      <div className="empty-state">
        <h2>Profile not found</h2>
        <p>{error || "This clinician profile may not exist."}</p>
        <Button to="/doctors" variant="outline">
          Back to directory
        </Button>
      </div>
    );
  return (
    <div className="detail-page">
      <div className="doctor-detail-hero">
        <Photo
          id="photo-1559839734-2b71ea197ec2"
          alt={`Portrait for ${doctor.name}`}
          className="doctor-detail-photo"
        />
        <div>
          <Eyebrow>Clinician profile</Eyebrow>
          <h1>{doctor.name}</h1>
          <p className="doctor-detail-specialty">{doctor.specialty}</p>
          <span className="listing-demo">
            {doctor.isDemo ? "DEMONSTRATION PROFILE" : "PUBLISHED PROFILE"} ·
            Review status: {doctor.reviewStatus}
          </span>
        </div>
      </div>
      <div className="detail-layout">
        <div className="detail-main">
          <h2>Profile information</h2>
          <p>
            {doctor.profileSummary ||
              "No additional profile summary has been provided."}
          </p>
          <p>
            Qualifications and availability are not inferred from this listing.
            Verify clinical suitability directly with the provider and your care
            team.
          </p>
        </div>
        <aside className="detail-aside">
          <h3>Questions about care?</h3>
          <p>
            Discuss clinical questions with a qualified healthcare professional.
          </p>
          <Button to="/hospitals" variant="teal">
            Explore provider directory
          </Button>
        </aside>
      </div>
    </div>
  );
}

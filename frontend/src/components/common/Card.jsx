import "./Card.css";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Card({ hospital, treatment }) {
  if (hospital)
    return (
      <article className="hospital-card">
        <Link
          className="card-image"
          to={`/hospitals/${hospital.id}`}
          aria-label={`View ${hospital.name}`}
        >
          <img
            src={hospital.image}
            alt={`Illustrative exterior or setting for ${hospital.name}`}
            loading="lazy"
          />
          <span className="demo-badge">Demo profile</span>
        </Link>
        <div className="hospital-card-body">
          <p className="card-location">
            <MapPin size={14} /> {hospital.city}, India
          </p>
          <h3>
            <Link to={`/hospitals/${hospital.id}`}>{hospital.name}</Link>
          </h3>
          <p>{hospital.specialties.join(" · ")}</p>
          <Link className="card-link" to={`/hospitals/${hospital.id}`}>
            View Details <ArrowUpRight size={16} />
          </Link>
        </div>
      </article>
    );
  return (
    <Link className="treatment-card" to={`/treatments/${treatment.id}`}>
      <span className="treatment-index">
        {String(treatment.id).slice(0, 2).toUpperCase()}
      </span>
      <h3>{treatment.name}</h3>
      <p>{treatment.description}</p>
      <span className="card-link">
        Explore treatment <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}

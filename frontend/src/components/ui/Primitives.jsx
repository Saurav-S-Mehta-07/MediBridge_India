import { ArrowUpRight, Check, ChevronDown, CircleAlert } from "lucide-react";
import { Link } from "react-router-dom";

const photos = {
  "photo-1586773860418-d37222d8fce3": "hospital-exterior.jpg",
  "photo-1519494026892-80bbd2d6fd0d": "hospital-interior.jpg",
  "photo-1551076805-e1869033e561": "care-team.jpg",
  "photo-1540541338287-41700207dee6": "travel-accommodation.jpg",
  "photo-1559839734-2b71ea197ec2": "doctor-portrait-one.jpg",
  "photo-1622253692010-333f2da6031d": "doctor-portrait-two.jpg",
  "photo-1594824476967-48c8b964273f": "doctor-portrait-three.jpg",
  "photo-1576091160399-112ba8d25d1d": "consultation-room.jpg",
  "photo-1576091160550-2173dba999ef": "care-team.jpg",
};

export function Button({
  children,
  to,
  href,
  variant = "dark",
  className = "",
  ...props
}) {
  const content = (
    <>
      {children}
      <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
    </>
  );
  const classes = `button button-${variant} ${className}`;
  if (to)
    return (
      <Link className={classes} to={to} {...props}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a className={classes} href={href} {...props}>
        {content}
      </a>
    );
  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}

export function Eyebrow({ children, light = false }) {
  return (
    <p className={`eyebrow${light ? " eyebrow-light" : ""}`}>
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  light = false,
  centered = false,
}) {
  return (
    <div
      className={`section-heading${light ? " section-heading-light" : ""}${centered ? " section-heading-center" : ""}`}
    >
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function Photo({ id, alt, className = "", position = "center" }) {
  return (
    <div className={`photo ${className}`}>
      <img
        src={`/images/${photos[id] || "hospital-exterior.jpg"}`}
        alt={alt}
        loading="lazy"
        style={{ objectPosition: position }}
        onError={(event) => {
          event.currentTarget.style.display = "none";
          event.currentTarget.parentElement.classList.add("photo-fallback");
        }}
      />
    </div>
  );
}

export function DemoNote({
  children = "Demonstration content · not a verified provider or partnership",
}) {
  return (
    <span className="demo-note">
      <CircleAlert size={13} aria-hidden="true" />
      {children}
    </span>
  );
}

export function SelectField({ label, children, ...props }) {
  return (
    <label className="select-field">
      <span>{label}</span>
      <span className="select-wrap">
        <select {...props}>{children}</select>
        <ChevronDown size={16} aria-hidden="true" />
      </span>
    </label>
  );
}

export function StatusList({ items }) {
  return (
    <ul className="status-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={15} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

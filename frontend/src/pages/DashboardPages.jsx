import {
  Bell,
  CalendarDays,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Plane,
  Quote,
  Settings,
  Upload,
  User,
  Users,
  BriefcaseMedical,
  Shield,
  BarChart3,
  Search,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout.jsx";
import { enquiries, hospitals } from "../data/mockData.js";

const patientNav = [
  ["Dashboard", LayoutDashboard, "/patient/dashboard"],
  ["Profile", User, "/patient/profile"],
  ["Enquiries", ClipboardList, "/patient/enquiries"],
  ["Appointments", CalendarDays, "/patient/appointments"],
  ["Documents", FileText, "/patient/documents"],
  ["Quotes", Quote, "/patient/quotes"],
  ["Travel", Plane, "/patient/travel"],
  ["AI Assistant", Bell, "/patient/assistant"],
].map(([label, icon, to]) => ({ label, icon, to }));
const hospitalNav = [
  ["Dashboard", LayoutDashboard, "/hospital/dashboard"],
  ["Enquiries", ClipboardList, "/hospital/enquiries"],
  ["Quotations", Quote, "/hospital/quotations"],
  ["Appointments", CalendarDays, "/hospital/appointments"],
  ["Profile", BriefcaseMedical, "/hospital/profile"],
].map(([label, icon, to]) => ({ label, icon, to }));
const adminNav = [
  ["Dashboard", LayoutDashboard, "/admin/dashboard"],
  ["Patients", Users, "/admin/patients"],
  ["Hospitals", BriefcaseMedical, "/admin/hospitals"],
  ["Enquiries", ClipboardList, "/admin/enquiries"],
  ["Analytics", BarChart3, "/admin/analytics"],
].map(([label, icon, to]) => ({ label, icon, to }));

export function PatientLayout() {
  return (
    <DashboardLayout role="patient" title="Aarav Mehta" nav={patientNav} />
  );
}
export function HospitalLayout() {
  return (
    <DashboardLayout role="hospital" title="Nila Medical" nav={hospitalNav} />
  );
}
export function AdminLayout() {
  return <DashboardLayout role="admin" title="Platform Admin" nav={adminNav} />;
}

export function PatientDashboard() {
  return (
    <>
      <PageTitle
        eyebrow="Patient dashboard"
        title="Good morning, Aarav."
        text="Here is an overview of your demonstration medical journey."
      />
      <div className="metric-grid">
        <Metric label="Active enquiries" value="3" />
        <Metric label="Upcoming appointments" value="1" />
        <Metric label="Pending documents" value="2" />
        <Metric label="Travel tasks" value="4" />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <PanelTitle title="Active treatment enquiry" />
          <div className="progress-card">
            <div>
              <strong>Cardiology</strong>
              <span>MB-1048</span>
            </div>
            <div className="progress-track">
              <span style={{ width: "72%" }} />
            </div>
            <p>Quotation received · Review with your care team</p>
          </div>
        </section>
        <section className="panel">
          <PanelTitle title="Upcoming consultation" />
          <div className="appointment-card">
            <CalendarDays size={22} />
            <div>
              <strong>Illustrative specialist call</strong>
              <p>18 Jan 2027 · 10:30 AM IST</p>
            </div>
          </div>
        </section>
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <PanelTitle title="Recent activity" />
          {[
            "Hospital comparison updated",
            "Document checklist revised",
            "Travel tasks refreshed",
          ].map((x, i) => (
            <div className="activity-row" key={x}>
              <span>0{i + 1}</span>
              <p>{x}</p>
              <small>Demo activity</small>
            </div>
          ))}
        </section>
        <section className="panel">
          <PanelTitle title="Hospital recommendations" />
          {hospitals.slice(0, 3).map((h) => (
            <Link className="hospital-row" key={h.id} to={`/hospitals/${h.id}`}>
              <img src={h.image} alt="" loading="lazy" />
              <div>
                <strong>{h.name}</strong>
                <span>{h.city}</span>
              </div>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </section>
      </div>
    </>
  );
}
export function PatientProfile() {
  return (
    <>
      <PageTitle
        eyebrow="Profile"
        title="Personal profile"
        text="Demonstration profile only. Do not enter real sensitive information."
      />
      <section className="panel profile-panel">
        <div className="profile-avatar">AM</div>
        <div className="profile-fields">
          <label>
            Full name
            <input defaultValue="Aarav Mehta" />
          </label>
          <label>
            Email
            <input type="email" defaultValue="aarav@example.com" />
          </label>
          <label>
            Country
            <input defaultValue="United Arab Emirates" />
          </label>
          <label>
            Preferred language
            <select defaultValue="English">
              <option>English</option>
              <option>Arabic</option>
              <option>Hindi</option>
            </select>
          </label>
        </div>
        <button className="button button-primary">Save Demo Profile</button>
      </section>
    </>
  );
}
export function PatientEnquiries() {
  return (
    <>
      <PageTitle
        eyebrow="Enquiries"
        title="My enquiries"
        text="Sample coordination records"
      />
      <section className="panel">
        <DataTable
          columns={[
            "Enquiry ID",
            "Treatment",
            "Hospital",
            "Submitted",
            "Status",
          ]}
          rows={enquiries.map((e) => [
            e.id,
            e.treatment,
            e.hospital,
            e.date,
            e.status,
          ])}
        />
      </section>
    </>
  );
}
export function PatientAppointments() {
  return (
    <>
      <PageTitle
        eyebrow="Appointments"
        title="Appointments"
        text="Illustrative consultation schedule"
      />
      <section className="panel">
        <div className="appointment-card">
          <CalendarDays size={24} />
          <div>
            <strong>Specialist consultation</strong>
            <p>Illustrative virtual call · 18 Jan 2027 · 10:30 AM IST</p>
          </div>
          <span className="status-pill">Confirmed demo</span>
        </div>
      </section>
    </>
  );
}
export function PatientDocuments() {
  return (
    <>
      <PageTitle
        eyebrow="Documents"
        title="Medical documents"
        text="Local demonstration interface. Files are not securely uploaded or stored."
      />
      <section className="panel">
        <form className="upload-box" data-demo-form>
          <Upload size={26} />
          <strong>Add sample document</strong>
          <input type="file" aria-label="Choose sample document" />
        </form>
        <div className="document-grid">
          {["MRI_report.pdf", "Passport_copy.jpg", "Medical_summary.pdf"].map(
            (name, i) => (
              <article key={name}>
                <FileText size={22} />
                <div>
                  <strong>{name}</strong>
                  <p>{i === 2 ? "Pending review" : "Demo document"}</p>
                </div>
                <span className="status-pill">
                  {i === 2 ? "Review" : "Available"}
                </span>
              </article>
            ),
          )}
        </div>
      </section>
    </>
  );
}
export function PatientQuotes() {
  return (
    <>
      <PageTitle
        eyebrow="Quotations"
        title="Hospital quotations"
        text="Illustrative comparison only — not official hospital offers."
      />
      <div className="quote-grid">
        {hospitals.slice(0, 3).map((h, i) => (
          <article className="panel" key={h.id}>
            <h3>{h.name}</h3>
            <p>{h.city}</p>
            {[
              [
                "Treatment estimate",
                ["USD 8,400", "USD 9,100", "USD 7,900"][i],
              ],
              ["Doctor fees", "USD 1,200"],
              ["Hospital charges", "USD 5,000"],
              ["Accommodation", "USD 1,100"],
              ["Travel estimate", "USD 900"],
            ].map(([k, v]) => (
              <div className="quote-line" key={k}>
                <span>{k}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </article>
        ))}
      </div>
      <p className="detail-disclaimer">
        Sample figures are illustrative and exclude unlisted clinical or travel
        costs.
      </p>
    </>
  );
}
export function PatientTravel() {
  return (
    <>
      <PageTitle
        eyebrow="Travel"
        title="Travel coordination"
        text="Demonstration checklist"
      />
      <div className="dashboard-grid">
        <section className="panel">
          <PanelTitle title="Visa information" />
          <p>
            Confirm medical visa categories and required documents with official
            authorities.
          </p>
          <Link className="card-link" to="/travel">
            Open travel guide <ArrowUpRight size={16} />
          </Link>
        </section>
        <section className="panel">
          <PanelTitle title="Travel checklist" />
          {[
            "Passport validity checked",
            "Hospital invitation prepared",
            "Accommodation shortlist",
            "Airport pickup request",
            "Interpreter request",
          ].map((x, i) => (
            <label className="check-row" key={x}>
              <input type="checkbox" defaultChecked={i < 2} />
              <span>{x}</span>
            </label>
          ))}
        </section>
      </div>
    </>
  );
}
export function PatientAssistant() {
  return (
    <>
      <PageTitle
        eyebrow="AI assistant"
        title="Administrative support"
        text="Deterministic frontend demo — no external AI service."
      />
      <section className="panel assistant-demo">
        <div className="chat-messages" data-chat-messages>
          <div className="chat-bubble assistant">
            Hello Aarav. I can explain this demo journey or help organize travel
            and document questions.
          </div>
        </div>
        <form className="chat-form" data-chat-form>
          <input
            name="message"
            placeholder="Ask an administrative question"
            required
          />
          <button type="submit">Send</button>
        </form>
      </section>
    </>
  );
}

export function HospitalDashboard() {
  return (
    <>
      <PageTitle
        eyebrow="Hospital workspace"
        title="Nila Medical Centre"
        text="Illustrative hospital portal overview"
      />
      <div className="metric-grid">
        <Metric label="Pending enquiries" value="12" />
        <Metric label="Draft quotations" value="5" />
        <Metric label="Appointments today" value="8" />
        <Metric label="Travel requests" value="3" />
      </div>
      <HospitalTable />
    </>
  );
}
export function HospitalEnquiries() {
  return (
    <>
      <PageTitle eyebrow="Enquiries" title="Patient enquiries" />
      <HospitalTable />
    </>
  );
}
export function HospitalQuotations() {
  return (
    <>
      <PageTitle eyebrow="Quotations" title="Quotation status" />
      <section className="panel">
        <DataTable
          columns={["Reference", "Treatment", "Status", "Updated"]}
          rows={[
            ["MB-1048", "Cardiology", "Submitted", "Today"],
            ["MB-1022", "Orthopaedics", "Draft", "Yesterday"],
            ["MB-0981", "Neurology", "Under review", "3 Dec"],
          ]}
        />
      </section>
    </>
  );
}
export function HospitalAppointments() {
  return (
    <>
      <PageTitle eyebrow="Appointments" title="Upcoming appointments" />
      <section className="panel">
        <DataTable
          columns={["Patient", "Type", "Date", "Time"]}
          rows={[
            ["Demo Patient A", "Virtual consultation", "18 Jan", "10:30"],
            ["Demo Patient B", "Follow-up", "19 Jan", "14:00"],
          ]}
        />
      </section>
    </>
  );
}
export function HospitalProfile() {
  return (
    <>
      <PageTitle eyebrow="Profile" title="Hospital profile" />
      <section className="panel profile-panel">
        <div className="profile-fields">
          <label>
            Hospital name
            <input defaultValue="Nila Medical Centre" />
          </label>
          <label>
            City
            <input defaultValue="New Delhi" />
          </label>
          <label>
            International desk email
            <input defaultValue="international@example.com" />
          </label>
          <label>
            Contact number
            <input defaultValue="+91 00000 00000" />
          </label>
        </div>
        <button className="button button-primary">Save Demo Profile</button>
      </section>
    </>
  );
}

export function AdminDashboard() {
  return (
    <>
      <PageTitle
        eyebrow="Administration"
        title="Platform overview"
        text="All analytics are realistic-looking fictional demonstration data."
      />
      <div className="metric-grid">
        <Metric label="Demo patients" value="1,284" />
        <Metric label="Demo hospitals" value="38" />
        <Metric label="Total enquiries" value="564" />
        <Metric label="Pending requests" value="47" />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <PanelTitle title="Enquiry status" />
          <div className="bar-chart">
            {[
              ["Submitted", 74],
              ["Under review", 58],
              ["Quoted", 92],
              ["Travel", 48],
              ["Completed", 66],
            ].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <div>
                  <i style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <PanelTitle title="Recent activity" />
          {[
            "New demonstration patient added",
            "Hospital profile updated",
            "Enquiry assigned",
            "Quotation marked received",
          ].map((x, i) => (
            <div className="activity-row" key={x}>
              <span>0{i + 1}</span>
              <p>{x}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
export function AdminPatients() {
  return (
    <>
      <PageTitle eyebrow="Administration" title="Patient management" />
      <section className="panel">
        <DataTable
          columns={["Patient", "Country", "Status", "Enquiries"]}
          rows={[
            ["Aarav Mehta", "UAE", "Active", "3"],
            ["Nora Ibrahim", "Kenya", "Active", "1"],
            ["Liam Chen", "Singapore", "Review", "2"],
          ]}
        />
      </section>
    </>
  );
}
export function AdminHospitals() {
  return (
    <>
      <PageTitle eyebrow="Administration" title="Hospital management" />
      <section className="panel">
        <DataTable
          columns={["Hospital", "City", "Status", "Specialties"]}
          rows={hospitals.map((h) => [
            h.name,
            h.city,
            "Demo profile",
            h.specialties.join(", "),
          ])}
        />
      </section>
    </>
  );
}
export function AdminEnquiries() {
  return (
    <>
      <PageTitle eyebrow="Administration" title="Enquiry management" />
      <section className="panel">
        <DataTable
          columns={["ID", "Patient", "Treatment", "Status"]}
          rows={[
            ["MB-1048", "Aarav Mehta", "Cardiology", "Quotation received"],
            ["MB-1022", "Nora Ibrahim", "Orthopaedics", "Consultation"],
            ["MB-0981", "Liam Chen", "Neurology", "Under review"],
          ]}
        />
      </section>
    </>
  );
}
export function AdminAnalytics() {
  return (
    <>
      <PageTitle eyebrow="Administration" title="Platform analytics" />
      <div className="dashboard-grid">
        <section className="panel">
          <PanelTitle title="Monthly enquiries" />
          <div className="bar-chart">
            {[
              ["Aug", 41],
              ["Sep", 54],
              ["Oct", 62],
              ["Nov", 71],
              ["Dec", 86],
              ["Jan", 79],
            ].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <div>
                  <i style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <PanelTitle title="Data note" />
          <p>
            These values are fictional demonstration data. They are not live
            platform metrics or hospital performance claims.
          </p>
        </section>
      </div>
    </>
  );
}

function PageTitle({ eyebrow, title, text }) {
  return (
    <div className="dashboard-title">
      <p>{eyebrow}</p>
      <h1>{title}</h1>
      {text && <span>{text}</span>}
    </div>
  );
}
function Metric({ label, value }) {
  return (
    <article>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}
function PanelTitle({ title }) {
  return (
    <div className="panel-title">
      <h2>{title}</h2>
      <button aria-label="Panel options">•••</button>
    </div>
  );
}
function DataTable({ columns, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>
                  {j === row.length - 1 && typeof cell === "string" ? (
                    <span className="status-pill">{cell}</span>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function HospitalTable() {
  return (
    <section className="panel">
      <PanelTitle title="Recent patient enquiries" />
      <DataTable
        columns={["Enquiry", "Patient", "Treatment", "Status"]}
        rows={[
          ["MB-1048", "Demo Patient A", "Cardiology", "Quotation ready"],
          ["MB-1022", "Demo Patient B", "Orthopaedics", "Consultation"],
          ["MB-0981", "Demo Patient C", "Neurology", "Under review"],
        ]}
      />
    </section>
  );
}

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  BriefcaseMedical,
  CalendarDays,
  ClipboardList,
  FileText,
  Heart,
  LayoutDashboard,
  LogOut,
  Plane,
  Settings,
  Shield,
  Users,
} from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { api, withCsrf } from "../../services/api.js";
import { Eyebrow } from "../../components/ui/Primitives.jsx";

const definitions = {
  patient: {
    title: "Patient space",
    icon: Heart,
    nav: [
      ["Overview", LayoutDashboard],
      ["Personal profile", Users],
      ["My enquiries", ClipboardList],
      ["Quotations", FileText],
      ["Documents", FileText],
      ["Appointments", CalendarDays],
      ["Travel plans", Plane],
      ["Notifications", Bell],
      ["AI assistant", Heart],
      ["Account settings", Settings],
    ],
  },
  hospital: {
    title: "Hospital workspace",
    icon: BriefcaseMedical,
    nav: [
      ["Overview", LayoutDashboard],
      ["Hospital profile", BriefcaseMedical],
      ["Assigned enquiries", ClipboardList],
      ["Quotations", FileText],
      ["Appointments", CalendarDays],
      ["Notifications", Bell],
      ["Account settings", Settings],
    ],
  },
  admin: {
    title: "Administration",
    icon: Shield,
    nav: [
      ["Overview", LayoutDashboard],
      ["Users", Users],
      ["Hospitals", BriefcaseMedical],
      ["Doctors", Heart],
      ["Treatments", ClipboardList],
      ["Enquiries", ClipboardList],
      ["Quotations", FileText],
      ["Appointments", CalendarDays],
      ["Travel requests", Plane],
      ["Analytics", LayoutDashboard],
      ["Audit logs", Shield],
      ["Settings", Settings],
    ],
  },
};

function Status({ value }) {
  return (
    <span
      className={`status-pill status-${String(value).toLowerCase().replaceAll("_", "-")}`}
    >
      {value || "UNKNOWN"}
    </span>
  );
}

function Table({ columns, rows, empty = "No records yet." }) {
  if (!rows?.length)
    return (
      <div className="portal-empty compact">
        <h2>{empty}</h2>
        <p>Connected records will appear here.</p>
      </div>
    );
  return (
    <div className="portal-table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id || index}>
              {columns.map((column) => (
                <td key={column}>{row[column] ?? "-"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PortalGateMessage({ role }) {
  return (
    <div className="portal-gate">
      <div className="portal-gate-icon">
        <Shield size={25} />
      </div>
      <Eyebrow>Authenticated portal</Eyebrow>
      <h1>{definitions[role].title}</h1>
      <p>
        Use only your authorized account. Role and ownership checks are enforced
        by the API.
      </p>
      <Link className="button button-dark" to={`/portal/${role}`}>
        Open dashboard <ArrowRight size={16} />
      </Link>
    </div>
  );
}

export function PortalGate({ role }) {
  const { user, loading } = useAuth();
  if (loading)
    return (
      <div className="portal-gate">
        <p>Loading account...</p>
      </div>
    );
  if (!user) return <PortalGateMessage role={role} />;
  return <PortalShell role={role} />;
}

function EnquiryForm({ csrfToken, onCreated }) {
  const [step, setStep] = useState(1);
  const [specialties, setSpecialties] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [form, setForm] = useState({
    specialty: "",
    preferredCity: "",
    preferredHospital: "",
    requirements: "",
    expectedTravelPeriod: "",
    minimum: "",
    maximum: "",
    currency: "USD",
    preferredLanguage: "English",
    shareContactWithAssignedHospitals: false,
    shareDocumentsWithAssignedHospitals: false,
  });
  const [notice, setNotice] = useState("");
  useEffect(() => {
    Promise.all([
      api.get("/api/v1/hospitals", { params: { limit: 100 } }),
      api.get("/api/v1/treatments", { params: { limit: 100 } }),
    ])
      .then(([hospitalResult, treatmentResult]) => {
        setHospitals(hospitalResult.data.data);
        setSpecialties([
          ...new Set(
            treatmentResult.data.data
              .map((item) => item.specialty)
              .filter(Boolean),
          ),
        ]);
      })
      .catch(() => setNotice("Unable to load form options."));
  }, []);
  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }
  async function submit(event) {
    event.preventEvent?.();
    setNotice("");
    try {
      const body = {
        specialty: form.specialty,
        preferredCity: form.preferredCity || undefined,
        preferredHospital: form.preferredHospital || undefined,
        requirements: form.requirements || undefined,
        expectedTravelPeriod: form.expectedTravelPeriod || undefined,
        preferredLanguage: form.preferredLanguage,
        budget:
          form.minimum || form.maximum
            ? {
                currency: form.currency,
                minimum: form.minimum ? Number(form.minimum) : undefined,
                maximum: form.maximum ? Number(form.maximum) : undefined,
              }
            : undefined,
        consent: {
          shareContactWithAssignedHospitals:
            form.shareContactWithAssignedHospitals,
          shareDocumentsWithAssignedHospitals:
            form.shareDocumentsWithAssignedHospitals,
        },
      };
      const { data } = await api.post(
        "/api/v1/enquiries",
        body,
        withCsrf(csrfToken),
      );
      setNotice(`Enquiry ${data.data.reference} submitted successfully.`);
      onCreated?.(data.data);
      setStep(4);
    } catch (error) {
      setNotice(error.message || "Unable to submit the enquiry.");
    }
  }
  const nextDisabled = step === 1 && !form.specialty;
  return (
    <div className="journey-form">
      <div className="step-progress">
        {[1, 2, 3, 4].map((item) => (
          <span key={item} className={step >= item ? "active" : ""}>
            {item}
          </span>
        ))}
      </div>
      {step === 1 && (
        <div className="form-grid">
          <label>
            Specialty *
            <select
              value={form.specialty}
              onChange={(event) => set("specialty", event.target.value)}
            >
              <option value="">Select specialty</option>
              {specialties.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Preferred city
            <input
              value={form.preferredCity}
              onChange={(event) => set("preferredCity", event.target.value)}
              placeholder="City"
            />
          </label>
          <label>
            Preferred hospital
            <select
              value={form.preferredHospital}
              onChange={(event) => set("preferredHospital", event.target.value)}
            >
              <option value="">No preference</option>
              {hospitals.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
      {step === 2 && (
        <div className="form-grid">
          <label>
            General requirements
            <textarea
              value={form.requirements}
              onChange={(event) => set("requirements", event.target.value)}
              maxLength={3000}
            />
          </label>
          <label>
            Expected travel period
            <input
              value={form.expectedTravelPeriod}
              onChange={(event) =>
                set("expectedTravelPeriod", event.target.value)
              }
              placeholder="e.g. March 2027"
            />
          </label>
          <label>
            Preferred language
            <input
              value={form.preferredLanguage}
              onChange={(event) => set("preferredLanguage", event.target.value)}
            />
          </label>
        </div>
      )}
      {step === 3 && (
        <div className="form-grid">
          <label>
            Minimum budget
            <input
              type="number"
              min="0"
              value={form.minimum}
              onChange={(event) => set("minimum", event.target.value)}
            />
          </label>
          <label>
            Maximum budget
            <input
              type="number"
              min="0"
              value={form.maximum}
              onChange={(event) => set("maximum", event.target.value)}
            />
          </label>
          <label>
            Currency
            <input
              value={form.currency}
              maxLength={3}
              onChange={(event) =>
                set("currency", event.target.value.toUpperCase())
              }
            />
          </label>
          <label className="consent-row">
            <input
              type="checkbox"
              checked={form.shareContactWithAssignedHospitals}
              onChange={(event) =>
                set("shareContactWithAssignedHospitals", event.target.checked)
              }
            />{" "}
            Share contact information with assigned hospitals
          </label>
          <label className="consent-row">
            <input
              type="checkbox"
              checked={form.shareDocumentsWithAssignedHospitals}
              onChange={(event) =>
                set("shareDocumentsWithAssignedHospitals", event.target.checked)
              }
            />{" "}
            Share documents with assigned hospitals
          </label>
        </div>
      )}
      {step === 4 && (
        <div className="portal-success">
          <Shield size={24} />
          <h2>Enquiry submitted</h2>
          <p>{notice}</p>
        </div>
      )}
      {notice && step !== 4 && (
        <p className="form-notice" role="status">
          {notice}
        </p>
      )}
      {step < 4 && (
        <div className="form-actions">
          {step > 1 && (
            <button
              type="button"
              className="button button-outline"
              onClick={() => setStep(step - 1)}
            >
              Back
            </button>
          )}
          <button
            type="button"
            className="button button-dark"
            disabled={nextDisabled}
            onClick={() =>
              step === 3
                ? submit({ preventEvent: () => {} })
                : setStep(step + 1)
            }
          >
            {step === 3 ? "Submit enquiry" : "Continue"}
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

function PatientSection({ section, csrfToken }) {
  const [data, setData] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  useEffect(() => {
    if (
      ![
        "Overview",
        "My enquiries",
        "Quotations",
        "Documents",
        "Appointments",
        "Travel plans",
        "Notifications",
      ].includes(section)
    )
      return;
    setLoading(true);
    setError("");
    if (section === "Overview") {
      api
        .get("/api/v1/enquiries")
        .then(async (enquiriesResult) => {
          const enquiries = enquiriesResult.data.data;
          const quotationResults = await Promise.all(
            enquiries.map((item) =>
              api
                .get("/api/v1/quotations", {
                  params: { enquiryId: item.id, limit: 100 },
                }),
            ),
          );
          const quotationList = quotationResults.flatMap(
            (result) => result.data.data,
          );
          const [
            appointmentsResult,
            documentsResult,
            travelResult,
            notificationsResult,
          ] = await Promise.all([
            api.get("/api/v1/appointments"),
            api.get("/api/v1/documents"),
            api.get("/api/v1/travel"),
            api.get("/api/v1/notifications"),
          ]);
          setData([
            {
              enquiries,
              quotations: quotationList,
              appointments: appointmentsResult.data.data,
              documents: documentsResult.data.data,
              travel: travelResult.data.data,
              notifications: notificationsResult.data.data,
            },
          ]);
        })
        .catch((failure) =>
          setError(failure.message || "Unable to load dashboard"),
        )
        .finally(() => setLoading(false));
      return;
    }
    if (section === "Quotations") {
      api
        .get("/api/v1/enquiries")
        .then(async ({ data: enquiryResponse }) => {
          const results = await Promise.all(
            enquiryResponse.data.map((item) =>
              api
                .get("/api/v1/quotations", {
                  params: { enquiryId: item.id, limit: 100 },
                }),
            ),
          );
          setData(results.flatMap((result) => result.data.data));
          setMeta(null);
        })
        .catch((failure) =>
          setError(failure.message || "Unable to load quotations"),
        )
        .finally(() => setLoading(false));
      return;
    }
    const routes = {
      Overview: "/api/v1/enquiries",
      "My enquiries": "/api/v1/enquiries",
      Quotations: "/api/v1/quotations",
      Documents: "/api/v1/documents",
      Appointments: "/api/v1/appointments",
      "Travel plans": "/api/v1/travel",
      Notifications: "/api/v1/notifications",
    };
    const params = {};
    if (filter) params.status = filter;
    api
      .get(routes[section], { params })
      .then(({ data: response }) => {
        setData(response.data);
        setMeta(response.meta);
      })
      .catch((failure) => setError(failure.message || "Unable to load records"))
      .finally(() => setLoading(false));
  }, [section, filter]);

  if (section === "Personal profile")
    return <ProfileSection csrfToken={csrfToken} />;
  if (section === "My enquiries")
    return (
      <>
        <EnquiryForm csrfToken={csrfToken} onCreated={() => setFilter("")} />
        <SectionData
          section={section}
          data={data}
          loading={loading}
          error={error}
          meta={meta}
          setFilter={setFilter}
        />
      </>
    );
  if (section === "Travel plans")
    return <TravelSection csrfToken={csrfToken} />;
  if (section === "Documents")
    return <DocumentsSection csrfToken={csrfToken} />;
  if (section === "AI assistant")
    return <AssistantSection csrfToken={csrfToken} />;
  if (section === "Account settings")
    return <AccountSection />;
  return (
    <SectionData
      section={section}
      data={data}
      loading={loading}
      error={error}
      meta={meta}
      setFilter={setFilter}
    />
  );
}

function SectionData({ section, data, loading, error, meta, setFilter }) {
  if (loading)
    return (
      <div className="portal-empty compact">
        <h2>Loading...</h2>
      </div>
    );
  if (error)
    return (
      <div className="portal-empty compact">
        <h2>Unable to load {section.toLowerCase()}</h2>
        <p>{error}</p>
      </div>
    );
  if (section === "Overview") {
    const summary = data[0];
    if (!summary)
      return (
        <div className="portal-empty compact">
          <h2>No live activity yet</h2>
        </div>
      );
    const active = summary.enquiries.filter(
      (item) => !["CLOSED", "WITHDRAWN"].includes(item.status),
    ).length;
    const upcoming = summary.appointments.filter(
      (item) =>
        new Date(item.scheduledAt) > new Date() &&
        !["CANCELLED"].includes(item.status),
    ).length;
    return (
      <>
        <div className="metric-grid">
          <div>
            <span>Active enquiries</span>
            <strong>{active}</strong>
          </div>
          <div>
            <span>Submitted quotations</span>
            <strong>{summary.quotations.length}</strong>
          </div>
          <div>
            <span>Upcoming appointments</span>
            <strong>{upcoming}</strong>
          </div>
          <div>
            <span>Pending documents</span>
            <strong>{summary.documents.length}</strong>
          </div>
          <div>
            <span>Travel requests</span>
            <strong>{summary.travel.length}</strong>
          </div>
          <div>
            <span>Unread notifications</span>
            <strong>
              {summary.notifications.filter((item) => !item.readAt).length}
            </strong>
          </div>
        </div>
        <Table
          columns={["Reference", "Status", "Specialty", "Created"]}
          rows={summary.enquiries
            .slice(0, 5)
            .map((item) => ({
              id: item.id,
              Reference: item.reference,
              Status: <Status value={item.status} />,
              Specialty: item.specialty,
              Created: new Date(item.createdAt).toLocaleDateString(),
            }))}
          empty="No enquiries submitted"
        />
      </>
    );
  }
  if (section === "My enquiries")
    return (
      <Table
        columns={[
          "Reference",
          "Status",
          "Specialty",
          "Preferred city",
          "Created",
        ]}
        rows={data.map((item) => ({
          id: item.id,
          Reference: item.reference,
          Status: <Status value={item.status} />,
          Specialty: item.specialty,
          "Preferred city": item.preferredCity || "Flexible",
          Created: new Date(item.createdAt).toLocaleDateString(),
        }))}
        empty="No enquiries submitted"
      />
    );
  if (section === "Quotations")
    return (
      <>
        <Table
          columns={[
            "Hospital",
            "Currency",
            "Total",
            "Type",
            "Validity",
            "Status",
          ]}
          rows={data.map((item) => ({
            id: item.id,
            Hospital: item.hospital,
            Currency: item.currency,
            Total: `${item.currency} ${item.totalEstimatedAmount?.toLocaleString()}`,
            Type: item.type,
            Validity: new Date(item.validity).toLocaleDate(),
            Status: <Status value={item.status} />,
          }))}
          empty="No quotations received"
        />
        {data.length > 0 && (
          <div className="journey-form">
            <h2>Cost comparison</h2>
            <div className="metric-grid">
              {data.map((item) => (
                <div key={item.id}>
                  <span>
                    {item.type === "INDICATIVE_ESTIMATE"
                      ? "Indicative estimate"
                      : "Hospital quotation"}{" "}
                    · {item.currency}
                  </span>
                  <strong>{item.totalEstimatedAmount?.toLocaleString()}</strong>
                  <p>Valid until {new Date(item.validity).toLocaleDate()}</p>
                </div>
              ))}
            </div>
            <p className="form-notice">
              Costs are estimates or provider submissions, not guaranteed
              treatment costs.
            </p>
          </div>
        )}
      </>
    );
  if (section === "Documents")
    return (
      <Table
        columns={["Name", "Type", "Size", "Created"]}
        rows={data.map((item) => ({
          id: item.id,
          Name: item.originalName,
          Type: item.mediaType,
          Size: `${Math.ceil(item.byteSize / 1024)} KB`,
          Created: new Date(item.createdAt).toLocaleDate(),
        }))}
        empty="No documents uploaded"
      />
    );
  if (section === "Appointments")
    return (
      <Table
        columns={["Hospital", "Scheduled", "Status", "Timezone"]}
        rows={data.map((item) => ({
          id: item.id,
          Hospital: item.hospital,
          Scheduled: new Date(item.scheduledAt).toLocaleString(),
          Status: <Status value={item.status} />,
          Timezone: item.timezone,
        }))}
        empty="No appointments"
      />
    );
  if (section === "Travel plans")
    return (
      <Table
        columns={["Type", "Destination", "Status", "Created"]}
        rows={data.map((item) => ({
          id: item.id,
          Type: item.type.replaceAll("_", " "),
          Destination: item.destinationCity || "To be coordinated",
          Status: <Status value={item.status} />,
          Created: new Date(item.createdAt).toLocaleDate(),
        }))}
        empty="No travel requests"
      />
    );
  if (section === "Notifications")
    return (
      <Table
        columns={["Title", "Message", "Status", "Created"]}
        rows={data.map((item) => ({
          id: item.id,
          Title: item.title,
          Message: item.message,
          Status: item.readAt ? "Read" : "Unread",
          Created: new Date(item.createdAt).toLocaleString(),
        }))}
        empty="No notifications"
      />
    );
  return null;
}

function ProfileSection({ csrfToken }) {
  const [profile, setProfile] = useState({
    preferredCountry: "",
    preferredLanguage: "English",
    timezone: "",
    phone: "",
  });
  const [notice, setNotice] = useState("");
  useEffect(() => {
    api
      .get("/api/v1/auth/me")
      .then(({ data }) =>
        setProfile({
          preferredCountry: data.data.profile?.preferredCountry || "",
          preferredLanguage: data.data.profile?.preferredLanguage || "English",
          timezone: data.data.profile?.timezone || "",
          phone: data.data.profile?.phone || "",
        }),
      )
      .catch((error) => setNotice(error.message));
  }, []);
  async function submit(event) {
    event.preventDefault();
    try {
      await api.patch("/api/v1/auth/me/profile", profile, withCsrf(csrfToken));
      setNotice("Profile updated.");
    } catch (error) {
      setNotice(error.message || "Unable to update profile.");
    }
  }
  return (
    <form className="journey-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          Preferred country
          <input
            value={profile.preferredCountry}
            onChange={(event) =>
              setProfile({ ...profile, preferredCountry: event.target.value })
            }
          />
        </label>
        <label>
          Preferred language
          <input
            value={profile.preferredLanguage}
            onChange={(event) =>
              setProfile({ ...profile, preferredLanguage: event.target.value })
            }
          />
        </label>
        <label>
          Timezone
          <input
            value={profile.timezone}
            onChange={(event) =>
              setProfile({ ...profile, timezone: event.target.value })
            }
          />
        </label>
        <label>
          Phone
          <input
            value={profile.phone}
            onChange={(event) =>
              setProfile({ ...profile, phone: event.target.value })
            }
          />
        </label>
      </div>
      <div className="form-actions">
        <button className="button button-dark" type="submit">
          Save profile
        </button>
      </div>
      {notice && <p className="form-notice">{notice}</p>}
    </form>
  );
}

function TravelSection({ csrfToken }) {
  const [requests, setRequests] = useState([]);
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({
    type: "ACCOMMODATION",
    destinationCity: "",
    requestedPeriod: "",
    language: "",
    coordinationNotes: "",
  });
  function load() {
    api
      .get("/api/v1/travel")
      .then(({ data }) => setRequests(data.data))
      .catch((error) => setNotice(error.message));
  }
  useEffect(load, []);
  async function submit(event) {
    event.preventDefault();
    try {
      await api.post("/api/v1/travel", form, withCsrf(csrfToken));
      setNotice("Travel assistance request created.");
      load();
    } catch (error) {
      setNotice(error.message || "Unable to create request.");
    }
  }
  return (
    <>
      <form className="journey-form" onSubmit={submit}>
        <div className="form-grid">
          <label>
            Request type
            <select
              value={form.type}
              onChange={(event) =>
                setForm({ ...form, type: event.target.value })
              }
            >
              {[
                "MEDICAL_VISA_INFORMATION",
                "ATTENDANT_VISA_GUIDANCE",
                "ACCOMMODATION",
                "AIRPORT_PICKUP",
                "LOCAL_TRANSPORT",
                "INTERPRETER",
              ].map((item) => (
                <option key={item} value={item}>
                  {item.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </label>
          <label>
            Destination city
            <input
              value={form.destinationCity}
              onChange={(event) =>
                setForm({ ...form, destinationCity: event.target.value })
              }
            />
          </label>
          <label>
            Requested period
            <input
              value={form.requestedPeriod}
              onChange={(event) =>
                setForm({ ...form, requestedPeriod: event.target.value })
              }
            />
          </label>
          <label>
            Preferred language
            <input
              value={form.language}
              onChange={(event) =>
                setForm({ ...form, language: event.target.value })
              }
            />
          </label>
          <label>
            Coordination notes
            <textarea
              value={form.coordinationNotes}
              onChange={(event) =>
                setForm({ ...form, coordinationNotes: event.target.value })
              }
            />
          </label>
        </div>
        <div className="form-actions">
          <button className="button button-dark" type="submit">
            Create request
          </button>
        </div>
        {notice && <p className="form-notice">{notice}</p>}
      </form>
      <Table
        columns={["Type", "Destination", "Status", "Created"]}
        rows={requests.map((item) => ({
          id: item.id,
          Type: item.type.replaceAll("_", " "),
          Destination: item.destinationCity || "Not specified",
          Status: <Status value={item.status} />,
          Created: new Date(item.createdAt).toLocaleDate(),
        }))}
        empty="No travel requests"
      />
    </>
  );
}

function DocumentsSection({ csrfToken }) {
  const [items, setItems] = useState([]);
  const [notice, setNotice] = useState("");
  const [file, setFile] = useState(null);
  function load() {
    api
      .get("/api/v1/documents")
      .then(({ data }) => setItems(data.data))
      .catch((error) => setNotice(error.message));
  }
  useEffect(load, []);
  async function upload(event) {
    event.preventDefault();
    if (!file) return;
    const form = new FormData();
    form.append("document", file);
    try {
      await api.post("/api/v1/documents", form, {
        headers: {
          ...withCsrf(csrfToken).headers,
          "Content-Type": "multipart/form-data",
        },
      });
      setNotice("Document uploaded privately.");
      setFile(null);
      load();
    } catch (error) {
      setNotice(error.message || "Unable to upload document.");
    }
  }
  async function process(documentId) {
    try {
      await api.post(
        `/api/v1/documents/${documentId}/process`,
        {},
        withCsrf(csrfToken),
      );
      setNotice(
        "Document processed. Review the generated metadata before sharing.",
      );
      load();
    } catch (error) {
      setNotice(error.message || "Document processing failed.");
    }
  }
  return (
    <>
      <form className="journey-form" onSubmit={upload}>
        <h2>Upload document</h2>
        <label>
          Select PDF, DOCX, JPEG or PNG
          <input
            type="file"
            accept=".pdf,.docx,.jpg,.jpeg,.png,application/pdf"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
          />
        </label>
        <div className="form-actions">
          <button className="button button-dark" type="submit" disabled={!file}>
            Upload privately
          </button>
        </div>
        {notice && <p className="form-notice">{notice}</p>}
      </form>
      <Table
        columns={["Name", "Status", "Document type", "Summary", "Action"]}
        rows={items.map((item) => ({
          id: item.id,
          Name: item.originalName,
          Status: <Status value={item.processingStatus} />,
          "Document type": item.documentType || "Pending review",
          Summary: item.administrativeSummary || "Not processed",
          Action: (
            <button
              type="button"
              className="text-button"
              onClick={() => process(item.id)}
              disabled={item.processingStatus === "PROCESSING"}
            >
              {item.processingStatus === "COMPLETED" ? "Reprocess" : "Process"}
            </button>
          ),
        }))}
        empty="No documents uploaded"
      />
    </>
  );
}

function AssistantSection({ csrfToken }) {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [language, setLanguage] = useState("English");
  const [loading, setLoading] = useState(false);
  const [provider, setProvider] = useState("");
  const suggestions = [
    "Summarize my current journey.",
    "What does my current enquiry status mean?",
    "How do I compare hospital quotations?",
    "Which documents are still pending?",
  ];
  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post(
        "/api/v1/ai/chat",
        { message, language },
        withCsrf(csrfToken),
      );
      setReply(data.data.reply);
      setProvider(data.data.provider || "");
    } catch (error) {
      setReply(
        error.message ||
          "The assistant is temporarily unavailable. Your other portal features remain usable.",
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      <div className="suggested-questions">
        {suggestions.map((item) => (
          <button type="button" key={item} onClick={() => setMessage(item)}>
            {item}
            <ArrowRight size={14} />
          </button>
        ))}
      </div>
      <form className="journey-form" onSubmit={submit}>
        <div className="form-grid">
          <label>
            Language
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              {["English", "Hindi", "Arabic", "French", "Spanish"].map(
                (item) => (
                  <option key={item}>{item}</option>
                ),
              )}
            </select>
          </label>
        </div>
        <label>
          Platform question
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Ask about your journey or platform workflows."
          />
        </label>
        <div className="form-actions">
          <button
            className="button button-dark"
            type="submit"
            disabled={loading || !message.trim()}
          >
            {loading ? "Thinking..." : "Ask assistant"}
            <ArrowRight size={16} />
          </button>
        </div>
        {reply && (
          <div className="assistant-reply">
            <span>
              {provider
                ? `Answered with ${provider}`
                : "Administrative assistance"}
            </span>
            <p>{reply}</p>
          </div>
        )}
      </form>
    </>
  );
}

function AccountSection() {
  const { logout } = useAuth();
  const [notice, setNotice] = useState("");
  async function handleLogout() {
    try {
      await logout();
      setNotice("Signed out securely.");
    } catch (error) {
      setNotice(error.message || "Unable to sign out. Please try again.");
    }
  }
  return (
    <div className="account-panel">
      <h2>Session security</h2>
      <p>Sign out invalidates your server-side session.</p>
      <button
        className="button button-dark"
        type="button"
        onClick={handleLogout}
      >
        Log out securely
      </button>
      {notice && <p className="form-notice">{notice}</p>}
    </div>
  );
}

function HospitalSection({ section, csrfToken }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [quotation, setQuotation] = useState({
    enquiryId: "",
    currency: "USD",
    consultationCharges: "",
    professionalCharges: "",
    roomCharges: "",
    procedureCharges: "",
    medicationEstimate: "",
    diagnostics: "",
    otherCharges: "",
    travelAccommodationEstimate: "",
    validity: "",
    notes: "",
  });
  useEffect(() => {
    if (
      ![
        "Overview",
        "Assigned enquiries",
        "Quotations",
        "Appointments",
      ].includes(section)
    )
      return;
    setLoading(true);
    const route =
      section === "Assigned enquiries"
        ? "/api/v1/enquiries/hospital/assigned"
        : section === "Quotations"
          ? "/api/v1/quotations"
          : section === "Appointments"
            ? "/api/v1/appointments"
            : "/api/v1/enquiries/hospital/assigned";
    api
      .get(route)
      .then(({ data }) => setRows(data.data))
      .catch((failure) => setError(failure.message))
      .finally(() => setLoading(false));
  }, [section]);
  async function submitQuotation(event) {
    event.preventDefault();
    try {
      await api.post(
        "/api/v1/quotations",
        {
          enquiryId: quotation.enquiryId,
          currency: quotation.currency,
          costBreakdown: {
            consultationCharges: Number(quotation.consultationCharges || 0),
            professionalCharges: Number(quotation.professionalCharges || 0),
            roomCharges: Number(quotation.roomCharges || 0),
            procedureCharges: Number(quotation.procedureCharges || 0),
            medicationEstimate: Number(quotation.medicationEstimate || 0),
            diagnostics: Number(quotation.diagnostics || 0),
            otherCharges: Number(quotation.otherCharges || 0),
            travelAccommodationEstimate: Number(
              quotation.travelAccommodationEstimate || 0,
            ),
          },
          validity: quotation.validity,
          notes: quotation.notes,
        },
        withCsrf(csrfToken),
      );
      setQuotation((current) => ({ ...current, enquiryId: "" }));
      setError("");
      setRows([]);
    } catch (failure) {
      setError(failure.message || "Unable to submit quotation");
    }
  }
  if (section === "Hospital profile")
    return <HospitalProfileSection csrfToken={csrfToken} />;
  if (section === "Account settings")
    return <AccountSection />;
  if (section === "Notifications") return <NotificationsSection />;
  if (loading)
    return (
      <div className="portal-empty compact">
        <h2>Loading...</h2>
      </div>
    );
  if (error)
    return (
      <div className="portal-empty compact">
        <h2>Unable to load</h2>
        <p>{error}</p>
      </div>
    );
  if (section === "Overview")
    return (
      <>
        <div className="metric-grid">
          <div>
            <span>Assigned enquiries</span>
            <strong>{rows.length}</strong>
          </div>
          <div>
            <span>Active coordination</span>
            <strong>
              {rows.filter((item) => item.status !== "CLOSED").length}
            </strong>
          </div>
        </div>
        <Table
          columns={["Reference", "Status", "Specialty", "City"]}
          rows={rows.map((item) => ({
            id: item.id,
            Reference: item.reference,
            Status: <Status value={item.status} />,
            Specialty: item.specialty,
            City: item.preferredCity || "Flexible",
          }))}
          empty="No assigned enquiries"
        />
      </>
    );
  if (section === "Assigned enquiries")
    return (
      <Table
        columns={["Reference", "Status", "Specialty", "Patient", "City"]}
        rows={rows.map((item) => ({
          id: item.id,
          Reference: item.reference,
          Status: <Status value={item.status} />,
          Specialty: item.specialty,
          Patient: item.patient?.name || "Consent not granted",
          City: item.preferredCity || "Flexible",
        }))}
        empty="No assigned enquiries"
      />
    );
  if (section === "Quotations")
    return (
      <>
        <Table
          columns={["Enquiry", "Currency", "Total", "Status", "Validity"]}
          rows={rows.map((item) => ({
            id: item.id,
            Enquiry: item.enquiry,
            Currency: item.currency,
            Total: `${item.currency} ${item.totalEstimatedAmount?.toLocaleString()}`,
            Status: <Status value={item.status} />,
            Validity: new Date(item.validity).toLocaleDate(),
          }))}
          empty="No quotations submitted"
        />
        <form className="journey-form" onSubmit={submitQuotation}>
          <h2>Submit quotation</h2>
          <div className="form-grid">
            <label>
              Enquiry ID
              <input
                value={quotation.enquiryId}
                onChange={(event) =>
                  setQuotation({ ...quotation, enquiryId: event.target.value })
                }
                required
              />
            </label>
            {Object.entries({
              consultationCharges: "Consultation",
              professionalCharges: "Professional",
              roomCharges: "Room",
              procedureCharges: "Procedure",
              medicationEstimate: "Medication",
              diagnostics: "Diagnostics",
              otherCharges: "Other",
              travelAccommodationEstimate: "Travel/accommodation",
            }).map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  type="number"
                  min="0"
                  value={quotation[key]}
                  onChange={(event) =>
                    setQuotation({ ...quotation, [key]: event.target.value })
                  }
                />
              </label>
            ))}
            <label>
              Currency
              <input
                value={quotation.currency}
                maxLength={3}
                onChange={(event) =>
                  setQuotation({
                    ...quotation,
                    currency: event.target.value.toUpperCase(),
                  })
                }
              />
            </label>
            <label>
              Validity
              <input
                type="date"
                value={quotation.validity}
                onChange={(event) =>
                  setQuotation({ ...quotation, validity: event.target.value })
                }
                required
              />
            </label>
            <label>
              Notes
              <textarea
                value={quotation.notes}
                onChange={(event) =>
                  setQuotation({ ...quotation, notes: event.target.value })
                }
              />
            </label>
          </div>
          <div className="form-actions">
            <button className="button button-dark" type="submit">
              Submit quotation
            </button>
          </div>
        </form>
      </>
    );
  if (section === "Appointments")
    return (
      <Table
        columns={["Patient", "Scheduled", "Status", "Timezone"]}
        rows={rows.map((item) => ({
          id: item.id,
          Patient: item.patient,
          Scheduled: new Date(item.scheduledAt).toLocaleString(),
          Status: <Status value={item.status} />,
          Timezone: item.timezone,
        }))}
        empty="No appointments"
      />
    );
  return null;
}

function HospitalProfileSection({ csrfToken }) {
  const [profile, setProfile] = useState(null);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    api
      .get("/api/v1/hospitals/profile")
      .then(({ data }) => setProfile(data.data))
      .catch((error) => setNotice(error.message));
  }, []);
  async function submit(event) {
    event.preventDefault();
    try {
      await api.patch(
        "/api/v1/hospitals/profile",
        profile,
        withCsrf(csrfToken),
      );
      setNotice("Hospital profile updated.");
    } catch (error) {
      setNotice(error.message || "Unable to update profile.");
    }
  }
  if (!profile)
    return (
      <div className="portal-empty compact">
        <h2>Loading profile...</h2>
        {notice && <p>{notice}</p>}
      </div>
    );
  return (
    <form className="journey-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          Name
          <input
            value={profile.name}
            onChange={(event) =>
              setProfile({ ...profile, name: event.target.value })
            }
          />
        </label>
        <label>
          City
          <input
            value={profile.city}
            onChange={(event) =>
              setProfile({ ...profile, city: event.target.value })
            }
          />
        </label>
        <label>
          State
          <input
            value={profile.state || ""}
            onChange={(event) =>
              setProfile({ ...profile, state: event.target.value })
            }
          />
        </label>
        <label>
          Description
          <textarea
            value={profile.description || ""}
            onChange={(event) =>
              setProfile({ ...profile, description: event.target.value })
            }
          />
        </label>
      </div>
      <div className="form-actions">
        <button className="button button-dark" type="submit">
          Save profile
        </button>
      </div>
      {notice && <p className="form-notice">{notice}</p>}
    </form>
  );
}

function NotificationsSection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/api/v1/notifications")
      .then(({ data }) => setItems(data.data))
      .catch((failure) => setError(failure.message || "Unable to load notifications"))
      .finally(() => setLoading(false));
  }, []);
  if (loading)
    return (
      <div className="portal-empty compact">
        <h2>Loading notifications...</h2>
      </div>
    );
  if (error)
    return (
      <div className="portal-empty compact" role="alert">
        <h2>Unable to load notifications</h2>
        <p>{error}</p>
      </div>
    );
  return (
    <Table
      columns={["Title", "Message", "Status", "Created"]}
      rows={items.map((item) => ({
        id: item.id,
        Title: item.title,
        Message: item.message,
        Status: item.readAt ? "Read" : "Unread",
        Created: new Date(item.createdAt).toLocaleString(),
      }))}
      empty="No notifications"
    />
  );
}

function AdminSection({ section, csrfToken }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (["Settings", "Overview"].includes(section) || section === "Analytics")
      return;
    setLoading(true);
    const routes = {
      Users: "/api/v1/users",
      Patients: "/api/v1/users?role=PATIENT",
      Hospitals: "/api/v1/admin/hospitals",
      Doctors: "/api/v1/admin/doctors",
      Treatments: "/api/v1/admin/treatments",
      Enquiries: "/api/v1/admin/enquiries",
      Quotations: "/api/v1/admin/quotations",
      Appointments: "/api/v1/appointments",
      "Travel requests": "/api/v1/admin/travel",
      "Audit logs": "/api/v1/admin/audit",
    };
    api
      .get(routes[section])
      .then(({ data }) => setRows(data.data))
      .catch((failure) => setError(failure.message))
      .finally(() => setLoading(false));
  }, [section]);
  if (section === "Overview" || section === "Analytics")
    return <AdminOverview />;
  if (section === "Settings") return <AccountSection />;
  if (loading)
    return (
      <div className="portal-empty compact">
        <h2>Loading...</h2>
      </div>
    );
  if (error)
    return (
      <div className="portal-empty compact">
        <h2>Unable to load</h2>
        <p>{error}</p>
      </div>
    );
  const columns =
    section === "Users" || section === "Patients"
      ? ["Name", "Email", "Role", "Status"]
      : section === "Hospitals"
        ? ["Name", "City", "Status", "Demo"]
        : section === "Doctors"
          ? ["Name", "Specialty", "Status", "Demo"]
          : section === "Treatments"
            ? ["Name", "Specialty", "Active", "Demo"]
            : section === "Enquiries"
              ? ["Reference", "Status", "Specialty", "City"]
              : section === "Quotations"
                ? ["Enquiry", "Hospital", "Currency", "Total", "Status"]
                : section === "Appointments"
                  ? ["Patient", "Hospital", "Scheduled", "Status"]
                  : section === "Travel requests"
                    ? ["Type", "Destination", "Status", "Created"]
                    : ["Action", "Resource", "Actor", "Created"];
  const tableRows = rows.map((item) => {
    if (section === "Users" || section === "Patients")
      return {
        id: item.id,
        Name: item.name,
        Email: item.email,
        Role: item.role,
        Status: item.status,
      };
    if (section === "Hospitals")
      return {
        id: item.id,
        Name: item.name,
        City: item.city,
        Status: item.reviewStatus,
        Demo: item.isDemo ? "Yes" : "No",
      };
    if (section === "Doctors")
      return {
        id: item.id,
        Name: item.name,
        Specialty: item.specialty,
        Status: item.reviewStatus,
        Demo: item.isDemo ? "Yes" : "No",
      };
    if (section === "Treatments")
      return {
        id: item.id,
        Name: item.name,
        Specialty: item.specialty,
        Active: item.isActive ? "Yes" : "No",
        Demo: item.isDemo ? "Yes" : "No",
      };
    if (section === "Enquiries")
      return {
        id: item.id,
        Reference: item.reference,
        Status: <Status value={item.status} />,
        Specialty: item.specialty,
        City: item.preferredCity || "Flexible",
      };
    if (section === "Quotations")
      return {
        id: item.id,
        Enquiry: item.enquiry,
        Hospital: item.hospital,
        Currency: item.currency,
        Total: `${item.currency} ${item.totalEstimatedAmount?.toLocaleString()}`,
        Status: <Status value={item.status} />,
      };
    if (section === "Appointments")
      return {
        id: item.id,
        Patient: item.patient,
        Hospital: item.hospital,
        Scheduled: new Date(item.scheduledAt).toLocaleString(),
        Status: <Status value={item.status} />,
      };
    if (section === "Travel requests")
      return {
        id: item.id,
        Type: item.type?.replaceAll("_", " "),
        Destination: item.destinationCity || "Not specified",
        Status: <Status value={item.status} />,
        Created: new Date(item.createdAt).toLocaleDate(),
      };
    return {
      id: item.id,
      Action: item.action,
      Resource: item.resourceType,
      Actor: item.actorRole || "System",
      Created: item.createdAt ? new Date(item.createdAt).toLocaleString() : "-",
    };
  });
  return (
    <Table
      columns={columns}
      rows={tableRows}
      empty={`No ${section.toLowerCase()} found`}
    />
  );
}

function AdminOverview() {
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/api/v1/admin/analytics")
      .then(({ data }) => setAnalytics(data.data))
      .catch((failure) => setError(failure.message || "Unable to load analytics"));
  }, []);
  if (error)
    return (
      <div className="portal-empty compact" role="alert">
        <h2>Unable to load analytics</h2>
        <p>{error}</p>
      </div>
    );
  if (!analytics)
    return (
      <div className="portal-empty compact">
        <h2>Loading analytics...</h2>
      </div>
    );
  return (
    <>
      <div className="metric-grid">
        {Object.entries(analytics).map(([key, value]) => (
          <div key={key}>
            <span>
              {key
                .replaceAll(/([A-Z])/g, " $1")
                .replace(/^./, (letter) => letter.toUpperCase())}
            </span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      {Object.keys(analytics).length === 0 && (
        <div className="portal-empty compact">
          <h2>No analytics available</h2>
          <p>Operational records will appear as data is created.</p>
        </div>
      )}
    </>
  );
}

function PortalShell({ role }) {
  const { user, csrfToken, logout } = useAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [logoutError, setLogoutError] = useState("");
  const definition = definitions[role];
  const RoleIcon = definition.icon;
  const activeSection = params.get("section") || "Overview";
  const validSection = definition.nav.some(([label]) => label === activeSection)
    ? activeSection
    : "Overview";
  async function leavePortal() {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      setLogoutError(error.message || "Unable to sign out. Please try again.");
    }
  }
  useEffect(() => {
    if (!params.get("section"))
      setParams({ section: "Overview" }, { replace: true });
  }, [params, setParams]);
  return (
    <div className="portal-layout">
      <aside className="portal-sidebar">
        <Link className="brand" to="/">
          <span className="brand-mark">
            M<span>+</span>
          </span>
          <span className="brand-name">
            MediBridge<small>INDIA</small>
          </span>
        </Link>
        <div className="portal-role">
          <RoleIcon size={16} />
          <span>{definition.title}</span>
        </div>
        <nav aria-label={`${role} portal navigation`}>
          {definition.nav.map(([label, Icon]) => (
            <button
              key={label}
              className={
                validSection === label
                  ? "portal-nav-item active"
                  : "portal-nav-item"
              }
              onClick={() => setParams({ section: label })}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>
        <button className="portal-logout" type="button" onClick={leavePortal}>
          <LogOut size={16} />
          Sign out securely
        </button>
        {logoutError && (
          <p className="form-notice" role="alert">
            {logoutError}
          </p>
        )}
      </aside>
      <main className="portal-main">
        <header className="portal-topbar">
          <div>
            <span className="portal-context">{definition.title}</span>
            <span className="portal-separator">/</span>
            <span>{validSection}</span>
          </div>
          <span className="portal-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || role[0].toUpperCase()}
          </span>
        </header>
        <div className="portal-content">
          <Eyebrow>{role} workspace</Eyebrow>
          <h1>
            {validSection === "Overview"
              ? `Welcome, ${user?.name?.split(" ")[0] || "user"}.`
              : validSection}
          </h1>
          <p className="portal-intro">
            Authorized live account data for your Medibridge journey.
          </p>
          {role === "patient" && (
            <PatientSection section={validSection} csrfToken={csrfToken} />
          )}
          {role === "hospital" && (
            <HospitalSection section={validSection} csrfToken={csrfToken} />
          )}
          {role === "admin" && (
            <AdminSection section={validSection} csrfToken={csrfToken} />
          )}
        </div>
        {role === "patient" && (
          <button
            type="button"
            className="assistant-float"
            onClick={() => setParams({ section: "AI assistant" })}
          >
            <Heart size={17} />
            <span>Ask MediBridge</span>
          </button>
        )}
      </main>
    </div>
  );
}

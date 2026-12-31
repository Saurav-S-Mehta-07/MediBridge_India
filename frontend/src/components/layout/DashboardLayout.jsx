import {
  Bell,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
} from "lucide-react";
import { Link, Outlet } from "react-router-dom";

export default function DashboardLayout({ role = "patient", title, nav }) {
  const pathname = window.location.pathname;
  const breadcrumbs = location.pathname.split("/").filter(Boolean);
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Link className="brand dashboard-brand" to="/">
          <span className="brand-mark">
            M<span>+</span>
          </span>
          <span className="brand-name">
            MediBridge <small>{role.toUpperCase()}</small>
          </span>
        </Link>
        <nav aria-label={`${role} portal navigation`}>
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                className={pathname === item.to ? "active" : ""}
                key={item.to}
                to={item.to}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link className="sidebar-logout" to="/">
          <LogOut size={17} />
          Back to website
        </Link>
      </aside>
      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <details
            className="dashboard-menu"
            onClick={(event) => {
              if (event.target.closest("a")) event.currentTarget.open = false;
            }}
          >
          <summary aria-label="Toggle dashboard navigation">
              <Menu size={20} />
            </summary>
            <nav>
              {nav.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
          <div className="breadcrumbs">
            {breadcrumbs.map((part, index) => (
              <span key={part}>
                {index > 0 && <ChevronRight size={13} />}
                {part.replaceAll("-", " ")}
              </span>
            ))}
          </div>
          <div className="dashboard-actions">
            <button aria-label="Notifications">
              <Bell size={18} />
              <span />
            </button>
            <div className="avatar">AM</div>
            <div>
              <strong>{title}</strong>
              <small>Demonstration account</small>
            </div>
          </div>
        </header>
        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

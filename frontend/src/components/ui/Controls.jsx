import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Link } from "react-router-dom";

export function InputField({ label, error, id, ...props }) {
  const fieldId = id || props.name;
  return (
    <label className="field-control" htmlFor={fieldId}>
      <span>{label}</span>
      <input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        {...props}
      />
      {error && (
        <span className="field-error" id={`${fieldId}-error`} role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

export function StatusBadge({ children, tone = "neutral" }) {
  return <span className={`status-badge status-${tone}`}>{children}</span>;
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={item.label}>
          {index > 0 && <span aria-hidden="true">/</span>}
          {item.to && index < items.length - 1 ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span
              aria-current={index === items.length - 1 ? "page" : undefined}
            >
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Modal({ open, title, onClose, children }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-backdrop">
      <section
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        ref={dialogRef}
      >
        <header>
          <h2 id="modal-title">{title}</h2>
          <button
            className="icon-button"
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </header>
        <div>{children}</div>
      </section>
      <button
        className="modal-backdrop-dismiss"
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
      />
    </div>
  );
}

export function DataTable({
  columns,
  rows,
  rowKey = "id",
  emptyMessage = "No records to display.",
}) {
  if (!rows.length)
    return <EmptyState title="Nothing here yet" description={emptyMessage} />;
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row[rowKey] ?? index}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pagination({ page, pageCount, onPageChange }) {
  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        <ArrowLeft size={16} />
      </button>
      <span>
        Page <strong>{page}</strong> of {pageCount}
      </span>
      <button
        type="button"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        <ArrowRight size={16} />
      </button>
    </nav>
  );
}

export function Toast({ message, tone = "success", onDismiss }) {
  if (!message) return null;
  return (
    <div
      className={`toast toast-${tone}`}
      role={tone === "error" ? "alert" : "status"}
    >
      <span>{message}</span>
      <button
        className="icon-button"
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}

export function Skeleton({ className = "" }) {
  return <span className={`skeleton ${className}`} aria-hidden="true" />;
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="shared-empty-state">
      <span className="empty-state-mark" />
      <h2>{title}</h2>
      <p>{description}</p>
      {action}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description,
  onRetry,
}) {
  return (
    <div className="shared-error-state" role="alert">
      <h2>{title}</h2>
      <p>{description}</p>
      {onRetry && (
        <button
          className="button button-outline"
          type="button"
          onClick={onRetry}
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function Dropdown({ label, children }) {
  return (
    <details className="shared-dropdown">
      <summary>{label}</summary>
      <div>{children}</div>
    </details>
  );
}

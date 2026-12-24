import { Link } from "react-router-dom";

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatLabel(value) {
  return String(value || "Unknown")
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function IncidentTable({ incidents, loading, error, onRetry }) {
  return (
    <section className="panel incidents-panel">
      {loading ? (
        <div className="table-loading" role="status" aria-label="Loading incidents">
          <div className="skeleton"></div>
          <div className="skeleton"></div>
          <div className="skeleton"></div>
        </div>
      ) : error ? (
        <div className="empty-state" role="alert">
          <p>{error}</p>
          <button className="secondary-button" onClick={onRetry}>
            Try again
          </button>
        </div>
      ) : incidents.length === 0 ? (
        <div className="empty-state">
          <strong>No incidents found</strong>
          <p>Try changing your search or filters.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="incident-table">
            <caption className="visually-hidden">Incidents matching the selected filters</caption>
            <thead>
              <tr>
                <th scope="col">Incident</th>
                <th scope="col">Category</th>
                <th scope="col">Severity</th>
                <th scope="col">Status</th>
                <th scope="col">Assignee</th>
                <th scope="col">Created</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((incident) => (
                <tr key={incident._id}>
                  <td>
                    <div className="incident-name">
                      <Link to={`/incidents/${incident._id}`}>
                        <strong>{incident.title}</strong>
                      </Link>
                      <span>{incident.description}</span>
                    </div>
                  </td>
                  <td>{incident.category}</td>
                  <td>
                    <span
                      className={`severity-badge ${String(incident.severity).toLowerCase()}`}
                    >
                      {formatLabel(incident.severity)}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`status-badge ${String(incident.status).toLowerCase()}`}
                    >
                      {formatLabel(incident.status)}
                    </span>
                  </td>
                  <td>{incident.assignedTo || "Unassigned"}</td>
                  <td className="date-cell">{formatDate(incident.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default IncidentTable;

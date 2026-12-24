import { Link } from "react-router-dom";

function formatDate(dateValue) {
  if (!dateValue) return "—";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatLabel(value) {
  if (!value) return "Unknown";

  return String(value)
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function RecentIncidents({ incidents, loading, error, onRetry }) {
  return (
    <section className="panel incidents-panel">
      <div className="panel-heading">
        <div>
          <h3>Recent Incidents</h3>
          <p>Latest reported incidents in your workspace</p>
        </div>

        <span className="record-count">{incidents.length} records</span>
      </div>

      {loading ? (
        <div className="table-loading">
          <div className="skeleton"></div>
          <div className="skeleton"></div>
          <div className="skeleton"></div>
        </div>
      ) : error ? (
        <div className="empty-state">
          <p>{error}</p>
          <button className="secondary-button" onClick={onRetry}>
            Try again
          </button>
        </div>
      ) : incidents.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">◈</span>
          <strong>No incidents found</strong>
          <p>Your recent incidents will appear here.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="incident-table">
            <thead>
              <tr>
                <th>INCIDENT</th>
                <th>SEVERITY</th>
                <th>STATUS</th>
                <th>CREATED</th>
              </tr>
            </thead>

            <tbody>
              {incidents.map((incident, index) => (
                <tr key={incident._id || incident.id || index}>
                  <td>
                    <div className="incident-name">
                      <Link to={`/incidents/${incident._id}`}>
                        <strong>
                          {incident.title || "Untitled incident"}
                        </strong>
                      </Link>
                      <span>{incident.description || "No description"}</span>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`severity-badge ${String(
                        incident.severity || "unknown",
                      ).toLowerCase()}`}
                    >
                      {formatLabel(incident.severity)}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`status-badge ${String(
                        incident.status || "unknown",
                      ).toLowerCase()}`}
                    >
                      {formatLabel(incident.status)}
                    </span>
                  </td>

                  <td className="date-cell">
                    {formatDate(incident.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default RecentIncidents;

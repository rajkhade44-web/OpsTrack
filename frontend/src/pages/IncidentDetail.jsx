import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import Sidebar from "../components/Sidebar.jsx";
import {
  deleteIncident,
  getIncidentById,
} from "../features/incidents/api/incidentService.js";

function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Unable to load this incident. Please try again."
  );
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
}

function IncidentDetail() {
  const { id } = useParams();
  return <IncidentDetailContent key={id} id={id} />;
}

function IncidentDetailContent({ id }) {
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const requestId = useRef(0);

  const loadIncident = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError("");

    try {
      const response = await getIncidentById(id);
      if (!response?.success || !response.data) {
        throw new Error(response?.message || "Unexpected incident response.");
      }
      if (currentRequestId === requestId.current) {
        setIncident(response.data);
      }
    } catch (requestError) {
      if (currentRequestId === requestId.current) {
        setError(getErrorMessage(requestError));
      }
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(loadIncident, 0);
    return () => {
      clearTimeout(timer);
      requestId.current += 1;
    };
  }, [loadIncident]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this incident? This action cannot be undone.")) {
      return;
    }

    setDeleting(true);
    setError("");
    try {
      const response = await deleteIncident(id);
      if (!response?.success) {
        throw new Error(response?.message || "Unable to delete incident.");
      }
      navigate("/incidents", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setDeleting(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">WORKSPACE / INCIDENTS / DETAILS</span>
            <h1>Incident details</h1>
          </div>
          <Link className="secondary-button" to="/incidents">
            Back to incidents
          </Link>
        </header>

        <div className="dashboard-content">
          {loading ? (
            <section className="panel" role="status">
              <div className="skeleton"></div>
              <div className="skeleton"></div>
            </section>
          ) : error && !incident ? (
            <section className="panel empty-state" role="alert">
              <p>{error}</p>
              <button className="secondary-button" onClick={loadIncident}>
                Try again
              </button>
            </section>
          ) : incident ? (
            <section className="panel incident-detail">
              <div className="panel-heading">
                <div>
                  <h2>{incident.title}</h2>
                  <p>{incident.category}</p>
                </div>
                <div className="incident-actions">
                  <Link
                    className="secondary-button"
                    to={`/incidents/${incident._id}/edit`}
                  >
                    Edit
                  </Link>
                  <button
                    className="danger-button"
                    onClick={handleDelete}
                    disabled={deleting}
                  >
                    {deleting ? "Deleting…" : "Delete"}
                  </button>
                </div>
              </div>

              {error && <div className="error-banner" role="alert">{error}</div>}

              <p className="incident-description">{incident.description}</p>
              <dl className="incident-fields">
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span
                      className={`status-badge ${String(incident.status).toLowerCase()}`}
                    >
                      {incident.status}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Severity</dt>
                  <dd>
                    <span
                      className={`severity-badge ${String(incident.severity).toLowerCase()}`}
                    >
                      {incident.severity}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Assigned to</dt>
                  <dd>{incident.assignedTo || "Unassigned"}</dd>
                </div>
                <div>
                  <dt>Environment</dt>
                  <dd>{incident.environment || "—"}</dd>
                </div>
                <div>
                  <dt>Created</dt>
                  <dd>{formatDate(incident.createdAt)}</dd>
                </div>
                <div>
                  <dt>Last updated</dt>
                  <dd>{formatDate(incident.updatedAt)}</dd>
                </div>
              </dl>
            </section>
          ) : null}
        </div>
      </main>
    </div>
  );
}

export default IncidentDetail;

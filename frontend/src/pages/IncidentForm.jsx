import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import Sidebar from "../components/Sidebar.jsx";
import IncidentFormFields from "../features/incidents/components/IncidentFormFields.jsx";
import {
  createIncident,
  getIncidentById,
  updateIncident,
} from "../features/incidents/api/incidentService.js";

const INITIAL_VALUES = {
  title: "",
  description: "",
  category: "",
  status: "OPEN",
  severity: "MEDIUM",
  assignedTo: "Unassigned",
  environment: "Production",
};

function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Unable to save the incident. Please try again."
  );
}

function IncidentForm() {
  const { id } = useParams();
  return <IncidentFormContent key={id || "create"} id={id} />;
}

function IncidentFormContent({ id }) {
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const [values, setValues] = useState({ ...INITIAL_VALUES });
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState([]);

  useEffect(() => {
    if (!id) return undefined;
    let active = true;

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getIncidentById(id);
        if (!response?.success || !response.data) {
          throw new Error(response?.message || "Unexpected incident response.");
        }

        if (active) {
          setValues({
            title: response.data.title || "",
            description: response.data.description || "",
            category: response.data.category || "",
            status: response.data.status || "OPEN",
            severity: response.data.severity || "MEDIUM",
            assignedTo: response.data.assignedTo || "Unassigned",
            environment: response.data.environment || "Production",
          });
        }
      } catch (requestError) {
        if (active) setError(getErrorMessage(requestError));
      } finally {
        if (active) setLoading(false);
      }
    }, 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setValidationErrors([]);

    try {
      const payload = { ...values };
      for (const field of ["assignedTo", "environment"]) {
        const value = values[field].trim();
        if (value) {
          payload[field] = value;
        } else {
          delete payload[field];
        }
      }

      const response = isEditing
        ? await updateIncident(id, payload)
        : await createIncident(payload);

      if (!response?.success || !response.data) {
        throw new Error(response?.message || "Unexpected save response.");
      }

      navigate(`/incidents/${response.data._id || id}`, { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setValidationErrors(requestError?.response?.data?.errors || []);
    } finally {
      setSubmitting(false);
    }
  };

  const fieldErrors = validationErrors.reduce((result, item) => {
    if (item.field) result[item.field] = item.message;
    return result;
  }, {});

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">
              WORKSPACE / INCIDENTS / {isEditing ? "EDIT" : "NEW"}
            </span>
            <h1>{isEditing ? "Edit incident" : "Create incident"}</h1>
          </div>
          <Link
            className="secondary-button"
            to={isEditing ? `/incidents/${id}` : "/incidents"}
          >
            Cancel
          </Link>
        </header>

        <div className="dashboard-content">
          {loading ? (
            <section className="panel" role="status">
              <div className="skeleton"></div>
              <div className="skeleton"></div>
            </section>
          ) : error && isEditing && !values.title ? (
            <section className="panel empty-state" role="alert">
              <p>{error}</p>
            </section>
          ) : (
            <form className="panel incident-form" onSubmit={handleSubmit}>
              <div className="panel-heading">
                <div>
                  <h2>{isEditing ? "Update incident details" : "Incident details"}</h2>
                  <p>Fields marked with * are required.</p>
                  <p className="form-help">
                    Assigned to and environment are optional. Leave either
                    blank while editing to keep its existing value. When
                    creating, blank values use the backend defaults.
                  </p>
                </div>
              </div>

              {error && (
                <div className="error-banner" role="alert">
                  <span>{error}</span>
                </div>
              )}
              {validationErrors.length > 0 && (
                <ul className="validation-summary" role="alert">
                  {validationErrors.map((item, index) => (
                    <li key={`${item.field || "error"}-${index}`}>
                      {item.message}
                    </li>
                  ))}
                </ul>
              )}

              <IncidentFormFields
                values={values}
                onChange={setValues}
                disabled={submitting}
                fieldErrors={fieldErrors}
              />

              <div className="form-actions">
                <button
                  className="primary-button"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting
                    ? "Saving…"
                    : isEditing
                      ? "Save changes"
                      : "Create incident"}
                </button>
                <Link
                  className="secondary-button"
                  to={isEditing ? `/incidents/${id}` : "/incidents"}
                >
                  Cancel
                </Link>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

export default IncidentForm;

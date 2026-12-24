import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import Sidebar from "../components/Sidebar.jsx";
import IncidentFilters from "../features/incidents/components/IncidentFilters.jsx";
import IncidentTable from "../features/incidents/components/IncidentTable.jsx";
import Pagination from "../features/incidents/components/Pagination.jsx";
import { getIncidents } from "../features/incidents/api/incidentService.js";

const PAGE_SIZE = 10;

function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Unable to load incidents. Please try again."
  );
}

function IncidentList() {
  const [filters, setFilters] = useState({
    sortBy: "createdAt",
    order: "desc",
  });
  const [page, setPage] = useState(1);
  const [incidents, setIncidents] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestId = useRef(0);

  const loadIncidents = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError("");

    try {
      const params = {
        ...filters,
        page,
        limit: PAGE_SIZE,
      };
      Object.keys(params).forEach((key) => {
        if (params[key] === "") delete params[key];
      });

      const response = await getIncidents(params);
      if (!response?.success || !Array.isArray(response.data)) {
        throw new Error(response?.message || "Unexpected incident response.");
      }

      if (currentRequestId === requestId.current) {
        setIncidents(response.data);
        setPagination(response.pagination || null);
      }
    } catch (requestError) {
      if (currentRequestId === requestId.current) {
        setError(getErrorMessage(requestError));
      }
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    const timer = setTimeout(loadIncidents, 0);
    return () => clearTimeout(timer);
  }, [loadIncidents]);

  const applyFilters = (nextFilters) => {
    setFilters(nextFilters);
    setPage(1);
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">WORKSPACE / INCIDENTS</span>
            <h1>Incidents</h1>
          </div>
          <Link className="primary-button" to="/incidents/new">
            Create incident
          </Link>
        </header>

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <h2>Incident management</h2>
              <p>Search, filter, and manage reported incidents.</p>
            </div>
          </section>

          <IncidentFilters
            key={JSON.stringify(filters)}
            values={filters}
            onApply={applyFilters}
            disabled={loading}
          />
          <IncidentTable
            incidents={incidents}
            loading={loading}
            error={error}
            onRetry={loadIncidents}
          />
          <Pagination
            pagination={pagination}
            onPageChange={setPage}
            disabled={loading}
          />
        </div>
      </main>
    </div>
  );
}

export default IncidentList;

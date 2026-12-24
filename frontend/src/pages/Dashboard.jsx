import { useCallback, useEffect, useState } from "react";

import Sidebar from "../components/Sidebar.jsx";
import StatCard from "../components/StatCard.jsx";
import BreakdownCard from "../components/BreakdownCard.jsx";
import RecentIncidents from "../components/RecentIncidents.jsx";
import {
  getIncidentStats,
  getIncidents,
} from "../features/incidents/api/incidentService.js";

const STATUS_COLORS = {
  OPEN: "#60a5fa",
  IN_PROGRESS: "#fbbf24",
  RESOLVED: "#34d399",
  CLOSED: "#94a3b8",
};

const SEVERITY_COLORS = {
  LOW: "#34d399",
  MEDIUM: "#60a5fa",
  HIGH: "#fbbf24",
  CRITICAL: "#f87171",
};

function getErrorMessage(reason) {
  return (
    reason?.response?.data?.message ||
    reason?.message ||
    "Something went wrong. Please try again."
  );
}

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [incidents, setIncidents] = useState([]);

  const [statsLoading, setStatsLoading] = useState(true);
  const [incidentsLoading, setIncidentsLoading] = useState(true);

  const [statsError, setStatsError] = useState("");
  const [incidentsError, setIncidentsError] = useState("");

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError("");

    try {
      const response = await getIncidentStats();

      if (!response?.success) {
        throw new Error(response?.message || "Unable to load statistics.");
      }

      setStats(response.data);
    } catch (error) {
      setStatsError(getErrorMessage(error));
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const loadIncidents = useCallback(async () => {
    setIncidentsLoading(true);
    setIncidentsError("");

    try {
      const response = await getIncidents({
        limit: 5,
        sortBy: "createdAt",
        order: "desc",
      });

      if (!response?.success) {
        throw new Error(response?.message || "Unable to load incidents.");
      }

      if (!Array.isArray(response.data)) {
        throw new Error("Unexpected incident response format.");
      }

      setIncidents(response.data);
    } catch (error) {
      setIncidentsError(getErrorMessage(error));
    } finally {
      setIncidentsLoading(false);
    }
  }, []);

  const loadDashboard = useCallback(async () => {
    await Promise.allSettled([loadStats(), loadIncidents()]);
  }, [loadStats, loadIncidents]);

    useEffect(() => {
    const timer = setTimeout(() => {
        loadDashboard();
    }, 0);

  return () => clearTimeout(timer);
}, [loadDashboard]);

  const statusData = stats?.byStatus || {};
  const severityData = stats?.bySeverity || {};

  const getCount = (data, key) => {
    const entry = Object.entries(data).find(
      ([name]) => name.toUpperCase() === key,
    );

    return Number(entry?.[1]) || 0;
  };

  const total =
    stats?.total ??
    Object.values(statusData).reduce(
      (sum, value) => sum + (Number(value) || 0),
      0,
    );

  const openCount = getCount(statusData, "OPEN");

  const inProgressCount = getCount(statusData, "IN_PROGRESS");

  const resolvedCount =
    getCount(statusData, "RESOLVED") + getCount(statusData, "CLOSED");

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">WORKSPACE / OVERVIEW</span>
            <h1>Dashboard</h1>
          </div>

          <button
            className="refresh-button"
            onClick={loadDashboard}
            disabled={statsLoading || incidentsLoading}
          >
            <span>↻</span>
            Refresh
          </button>
        </header>

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <h2>Operations Overview</h2>
              <p>Monitor incidents and track the health of your operations.</p>
            </div>

            <span className="live-indicator">
              <span className="status-dot"></span>
              Live data
            </span>
          </section>

          {statsError && (
            <div className="error-banner">
              <span>{statsError}</span>
              <button onClick={loadStats}>Retry</button>
            </div>
          )}

          <section className="stats-grid">
            <StatCard
              title="Total Incidents"
              value={statsError ? null : total}
              description="All reported incidents"
              icon="▤"
              color="blue"
              loading={statsLoading}
            />

            <StatCard
              title="Open Incidents"
              value={statsError ? null : openCount}
              description="Awaiting resolution"
              icon="◷"
              color="orange"
              loading={statsLoading}
            />

            <StatCard
              title="In Progress"
              value={statsError ? null : inProgressCount}
              description="Currently being handled"
              icon="↗"
              color="purple"
              loading={statsLoading}
            />

            <StatCard
              title="Resolved"
              value={statsError ? null : resolvedCount}
              description="Successfully completed"
              icon="✓"
              color="green"
              loading={statsLoading}
            />
          </section>

          <section className="breakdown-grid">
            <BreakdownCard
              title="Incident Status"
              subtitle="Distribution by current status"
              items={statusData}
              colors={STATUS_COLORS}
              loading={statsLoading}
              error={statsError}
            />

            <BreakdownCard
              title="Severity Distribution"
              subtitle="Distribution by severity level"
              items={severityData}
              colors={SEVERITY_COLORS}
              loading={statsLoading}
              error={statsError}
            />
          </section>

          <RecentIncidents
            incidents={incidents}
            loading={incidentsLoading}
            error={incidentsError}
            onRetry={loadIncidents}
          />

          <footer className="dashboard-footer">
            <span>OpsTrack Operations Dashboard</span>
            <span>Monitoring made simpler.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;

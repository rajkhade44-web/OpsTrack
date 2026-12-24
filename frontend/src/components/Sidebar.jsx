import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">O</div>
        <div>
          <h2>OpsTrack</h2>
          <span>Operations Center</span>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span className="nav-icon">▦</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/incidents"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span className="nav-icon">◈</span>
            Incidents
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="system-status">
          <span className="status-dot"></span>
          <div>
            <strong>OpsTrack</strong>
            <p>Monitoring workspace</p>
          </div>
        </div>
        <p className="sidebar-version">OpsTrack · Dashboard</p>
      </div>
    </aside>
  );
}

export default Sidebar;

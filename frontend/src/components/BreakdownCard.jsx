function BreakdownCard({ title, subtitle, items, colors, loading, error }) {
  const entries = Object.entries(items || {});
  const total = entries.reduce(
    (sum, [, value]) => sum + (Number(value) || 0),
    0,
  );

  return (
    <section className="panel breakdown-card">
      <div className="panel-heading">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <span className="panel-menu">•••</span>
      </div>

      {loading ? (
        <div className="breakdown-loading">
          <div className="skeleton"></div>
          <div className="skeleton"></div>
          <div className="skeleton"></div>
        </div>
      ) : error ? (
        <div className="inline-error">{error}</div>
      ) : entries.length === 0 ? (
        <div className="empty-state">No data available yet.</div>
      ) : (
        <>
          <div className="breakdown-total">
            <strong>{total}</strong>
            <span>incidents</span>
          </div>

          <div className="breakdown-list">
            {entries.map(([name, rawValue]) => {
              const value = Number(rawValue) || 0;
              const percentage = total > 0 ? (value / total) * 100 : 0;

              const color = colors[name.toUpperCase()] || "#64748b";

              return (
                <div className="breakdown-item" key={name}>
                  <div className="breakdown-label">
                    <span className="legend">
                      <span style={{ backgroundColor: color }}></span>
                      {name.replaceAll("_", " ")}
                    </span>
                    <strong>{value}</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}

export default BreakdownCard;

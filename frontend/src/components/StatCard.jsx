function StatCard({ title, value, description, icon, color, loading }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className="stat-title">{title}</span>
        <span className={`stat-icon ${color}`}>{icon}</span>
      </div>

      {loading ? (
        <div className="skeleton stat-skeleton"></div>
      ) : (
        <h2 className="stat-value">{value ?? "—"}</h2>
      )}

      <p className="stat-description">{description}</p>
    </article>
  );
}

export default StatCard;

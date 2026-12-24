const STATUS_OPTIONS = ["OPEN", "IN_PROGRESS", "RESOLVED"];
const SEVERITY_OPTIONS = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
const SORT_OPTIONS = ["createdAt", "updatedAt", "title", "severity", "status"];

function IncidentFilters({ values, onApply, disabled }) {
  const submitFilters = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextValues = Object.fromEntries(formData.entries());

    onApply({
      ...nextValues,
      sortBy: nextValues.sortBy || "createdAt",
      order: nextValues.order || "desc",
    });
  };

  return (
    <form className="incident-filters" onSubmit={submitFilters}>
      <label className="filter-field filter-search">
        <span>Search</span>
        <input
          type="search"
          name="search"
          defaultValue={values.search || ""}
          placeholder="Search title or description"
        />
      </label>

      <label className="filter-field">
        <span>Status</span>
        <select name="status" defaultValue={values.status || ""}>
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-field">
        <span>Severity</span>
        <select name="severity" defaultValue={values.severity || ""}>
          <option value="">All severities</option>
          {SEVERITY_OPTIONS.map((severity) => (
            <option key={severity} value={severity}>
              {severity}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-field">
        <span>Category</span>
        <input
          name="category"
          defaultValue={values.category || ""}
          placeholder="Exact category"
        />
      </label>

      <label className="filter-field">
        <span>Environment</span>
        <input
          name="environment"
          defaultValue={values.environment || ""}
          placeholder="Exact environment"
        />
      </label>

      <label className="filter-field">
        <span>Assignee</span>
        <input
          name="assignedTo"
          defaultValue={values.assignedTo || ""}
          placeholder="Exact assignee"
        />
      </label>

      <label className="filter-field">
        <span>Sort by</span>
        <select name="sortBy" defaultValue={values.sortBy || "createdAt"}>
          {SORT_OPTIONS.map((field) => (
            <option key={field} value={field}>
              {field.replace(/([A-Z])/g, " $1")}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-field">
        <span>Order</span>
        <select name="order" defaultValue={values.order || "desc"}>
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </label>

      <div className="filter-actions">
        <button className="primary-button" type="submit" disabled={disabled}>
          Apply filters
        </button>
        <button
          className="secondary-button"
          type="button"
          disabled={disabled}
          onClick={() => onApply({ sortBy: "createdAt", order: "desc" })}
        >
          Clear
        </button>
      </div>
    </form>
  );
}

export default IncidentFilters;

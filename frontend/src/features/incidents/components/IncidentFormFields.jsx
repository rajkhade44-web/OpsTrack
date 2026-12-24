const STATUS_OPTIONS = ["OPEN", "IN_PROGRESS", "RESOLVED"];
const SEVERITY_OPTIONS = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

function IncidentFormFields({ values, onChange, disabled, fieldErrors = {} }) {
  const updateField = (event) => {
    onChange({
      ...values,
      [event.target.name]: event.target.value,
    });
  };

  return (
    <div className="incident-form-fields">
      <label className="form-field">
        <span>Title <b aria-hidden="true">*</b></span>
        <input
          name="title"
          value={values.title}
          onChange={updateField}
          required
          disabled={disabled}
          aria-invalid={Boolean(fieldErrors.title)}
          aria-describedby={fieldErrors.title ? "title-error" : undefined}
        />
        {fieldErrors.title && <small id="title-error">{fieldErrors.title}</small>}
      </label>

      <label className="form-field">
        <span>Description <b aria-hidden="true">*</b></span>
        <textarea
          name="description"
          value={values.description}
          onChange={updateField}
          rows="5"
          required
          disabled={disabled}
          aria-invalid={Boolean(fieldErrors.description)}
          aria-describedby={
            fieldErrors.description ? "description-error" : undefined
          }
        />
        {fieldErrors.description && (
          <small id="description-error">{fieldErrors.description}</small>
        )}
      </label>

      <label className="form-field">
        <span>Category <b aria-hidden="true">*</b></span>
        <input
          name="category"
          value={values.category}
          onChange={updateField}
          required
          disabled={disabled}
          aria-invalid={Boolean(fieldErrors.category)}
          aria-describedby={fieldErrors.category ? "category-error" : undefined}
        />
        {fieldErrors.category && (
          <small id="category-error">{fieldErrors.category}</small>
        )}
      </label>

      <label className="form-field">
        <span>Status</span>
        <select
          name="status"
          value={values.status}
          onChange={updateField}
          disabled={disabled}
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </label>

      <label className="form-field">
        <span>Severity</span>
        <select
          name="severity"
          value={values.severity}
          onChange={updateField}
          disabled={disabled}
        >
          {SEVERITY_OPTIONS.map((severity) => (
            <option key={severity} value={severity}>
              {severity}
            </option>
          ))}
        </select>
      </label>

      <label className="form-field">
        <span>Assigned to</span>
        <input
          name="assignedTo"
          value={values.assignedTo}
          onChange={updateField}
          disabled={disabled}
        />
      </label>

      <label className="form-field">
        <span>Environment</span>
        <input
          name="environment"
          value={values.environment}
          onChange={updateField}
          disabled={disabled}
        />
      </label>
    </div>
  );
}

export default IncidentFormFields;

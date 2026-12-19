import { useState } from "react";
import { X, Save } from "lucide-react";

export default function IncidentForm({
  incident,
  onClose,
  onSave
}) {
  const [form, setForm] = useState({
    title: incident?.title || "",
    description: incident?.description || "",
    service: incident?.service || "",
    severity: incident?.severity || "Medium",
    status: incident?.status || "Open"
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await onSave(form);
    } catch (err) {
      setError(
        err.response?.data?.errors?.[0]?.message ||
        err.response?.data?.message ||
        "Unable to save incident"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="incident-form-title"
      >
        <div className="modal-header">
          <h2 id="incident-form-title">
            {incident ? "Edit Incident" : "Create Incident"}
          </h2>

          <button
            className="icon-btn"
            onClick={onClose}
            aria-label="Close"
            disabled={loading}
          >
            <X size={22} />
          </button>
        </div>

        {error && (
          <div className="error-message">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Incident title</label>

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Example: AWS EC2 Server Down"
            minLength={3}
            maxLength={150}
            required
          />

          <label>Description</label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the incident"
            minLength={5}
            maxLength={2000}
            rows={4}
            required
          />

          <label>Affected service</label>

          <input
            name="service"
            value={form.service}
            onChange={handleChange}
            placeholder="Example: AWS EC2"
            minLength={2}
            maxLength={100}
            required
          />

          <div className="form-grid">
            <div>
              <label>Severity</label>

              <select
                name="severity"
                value={form.severity}
                onChange={handleChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>

            <div>
              <label>Status</label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option>Open</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              className="primary-btn"
              disabled={loading}
            >
              <Save size={17} />

              {loading
                ? "Saving..."
                : "Save Incident"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
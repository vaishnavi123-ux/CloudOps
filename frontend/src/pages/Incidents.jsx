import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  X,
  RefreshCw
} from "lucide-react";

import api from "../api/axios";
import IncidentForm from "../components/IncidentForm";

export default function Incidents() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [incidents, setIncidents] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [severity, setSeverity] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(
    searchParams.get("create") === "true"
  );

  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);

  const fetchIncidents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/incidents", {
        params: {
          search: search || undefined,
          status: status || undefined,
          severity: severity || undefined
        }
      });

      setIncidents(response.data.incidents);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load incidents"
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, severity]);

  useEffect(() => {
    const timer = setTimeout(fetchIncidents, 300);

    return () => clearTimeout(timer);
  }, [fetchIncidents]);

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    setSearchParams({});
  };

  const handleSave = async (form) => {
    if (editing) {
      await api.put(`/incidents/${editing._id}`, form);
      setSuccess("Incident updated successfully");
    } else {
      await api.post("/incidents", form);
      setSuccess("Incident created successfully");
    }

    closeForm();
    await fetchIncidents();
  };

  const handleEdit = (incident) => {
    setEditing(incident);
    setShowForm(true);
  };

  const handleView = async (id) => {
    try {
      const response = await api.get(`/incidents/${id}`);
      setViewing(response.data.incident);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load incident"
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this incident?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/incidents/${id}`);

      setSuccess("Incident deleted successfully");

      await fetchIncidents();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete incident"
      );
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Incident Management</h1>

          <p className="muted">
            Monitor and manage your cloud incidents.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
        >
          <Plus size={19} />
          Create Incident
        </button>
      </div>

      {error && (
        <div className="error-message">{error}</div>
      )}

      {success && (
        <div className="success-message">
          {success}

          <button
            className="icon-btn"
            onClick={() => setSuccess("")}
            aria-label="Dismiss message"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div className="panel">
        <div className="filter-bar">
          <div className="search-box">
            <Search size={18} />

            <input
              placeholder="Search incidents..."
              aria-label="Search incidents"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              maxLength={100}
            />
          </div>

          <select
            aria-label="Filter by status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All Status</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

          <select
            aria-label="Filter by severity"
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option value="">All Severity</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>

          <button
            className="secondary-btn"
            onClick={fetchIncidents}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <p className="muted result-count">
          {incidents.length} incidents found
        </p>

        {loading ? (
          <div className="loading">
            Loading incidents...
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Incident</th>
                  <th>Service</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {incidents.map((incident) => (
                  <tr key={incident._id}>
                    <td>
                      <strong>{incident.title}</strong>

                      <small className="table-description">
                        {incident.description}
                      </small>
                    </td>

                    <td>{incident.service}</td>

                    <td>
                      <span
                        className={`badge ${incident.severity.toLowerCase()}`}
                      >
                        {incident.severity}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`badge ${incident.status.toLowerCase().replaceAll(" ", "-")}`}
                      >
                        {incident.status}
                      </span>
                    </td>

                    <td>
                      {new Date(
                        incident.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="icon-btn view-btn"
                          title="View incident"
                          aria-label="View incident"
                          onClick={() =>
                            handleView(incident._id)
                          }
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          className="icon-btn edit-btn"
                          title="Edit incident"
                          aria-label="Edit incident"
                          onClick={() =>
                            handleEdit(incident)
                          }
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="icon-btn delete-btn"
                          title="Delete incident"
                          aria-label="Delete incident"
                          onClick={() =>
                            handleDelete(incident._id)
                          }
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {incidents.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="empty-state"
                    >
                      No incidents found. Create a new
                      incident or change your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <IncidentForm
          incident={editing}
          onClose={closeForm}
          onSave={handleSave}
        />
      )}

      {viewing && (
        <div className="modal-overlay">
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="details-title"
          >
            <div className="modal-header">
              <h2 id="details-title">Incident Details</h2>

              <button
                className="icon-btn"
                aria-label="Close details"
                onClick={() => setViewing(null)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="incident-details">
              <h3>{viewing.title}</h3>

              <p>{viewing.description}</p>

              <p>
                <strong>Service:</strong>{" "}
                {viewing.service}
              </p>

              <p>
                <strong>Severity:</strong>{" "}
                {viewing.severity}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {viewing.status}
              </p>

              <p>
                <strong>Created:</strong>{" "}
                {new Date(
                  viewing.createdAt
                ).toLocaleString()}
              </p>
            </div>

            <button
              className="secondary-btn"
              onClick={() => setViewing(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
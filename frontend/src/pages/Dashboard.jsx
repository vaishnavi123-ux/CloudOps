import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Layers,
  AlertCircle,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
    critical: 0
  });

  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsResponse, incidentResponse] =
          await Promise.all([
            api.get("/incidents/stats"),
            api.get("/incidents")
          ]);

        setStats(statsResponse.data.stats);

        setIncidents(
          incidentResponse.data.incidents.slice(0, 5)
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const cards = [
    {
      title: "Total Incidents",
      value: stats.total,
      icon: Layers,
      color: "blue"
    },
    {
      title: "Open Incidents",
      value: stats.open,
      icon: AlertCircle,
      color: "red"
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: Clock,
      color: "orange"
    },
    {
      title: "Resolved",
      value: stats.resolved,
      icon: CheckCircle,
      color: "green"
    },
    {
      title: "Critical Incidents",
      value: stats.critical,
      icon: AlertTriangle,
      color: "purple"
    }
  ];

  const chartData = [
    {
      name: "Open",
      value: stats.open,
      color: "#ef4444"
    },
    {
      name: "In Progress",
      value: stats.inProgress,
      color: "#f59e0b"
    },
    {
      name: "Resolved",
      value: stats.resolved,
      color: "#22c55e"
    }
  ];

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>

          <p className="muted">
            Welcome, {user?.name || "User"}.
            Here is your incident overview.
          </p>
        </div>

        <Link
          to="/incidents?create=true"
          className="primary-btn"
        >
          <Plus size={18} />
          New Incident
        </Link>
      </div>

      <div className="stats-grid">
        {cards.map((card) => (
          <div className="stat-card" key={card.title}>
            <div className={`stat-icon ${card.color}`}>
              <card.icon size={23} />
            </div>

            <p>{card.title}</p>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="panel">
          <h3>Incident Distribution</h3>

          {stats.total === 0 ? (
            <div className="empty-state">
              No incidents to display
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={3}
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="panel">
          <h3>Incident Status Overview</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar dataKey="value" radius={[5, 5, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h3>Recent Incidents</h3>

          <Link to="/incidents">View All</Link>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Incident</th>
                <th>Service</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>

            <tbody>
              {incidents.map((incident) => (
                <tr key={incident._id}>
                  <td>{incident.title}</td>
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
                </tr>
              ))}

              {incidents.length === 0 && (
                <tr>
                  <td colSpan={5} className="empty-state">
                    No incidents found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
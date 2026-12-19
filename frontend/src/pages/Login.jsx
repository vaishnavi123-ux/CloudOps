import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Cloud, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(form);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect to the server"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <Cloud size={52} />

        <h1>CloudOps</h1>

        <h2>Cloud Incident Management</h2>

        <p>
          Monitor, manage and resolve cloud
          infrastructure incidents from one platform.
        </p>

        <div className="auth-features">
          <span>✓ Secure authentication</span>
          <span>✓ Incident lifecycle management</span>
          <span>✓ Real-time API-driven dashboard</span>
        </div>
      </div>

      <div className="auth-content">
        <form
          className="auth-card"
          onSubmit={handleSubmit}
        >
          <h2>Welcome back</h2>

          <p className="muted">
            Sign in to your CloudOps account
          </p>

          {error && (
            <div className="error-message">{error}</div>
          )}

          <label>Email address</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button
            className="primary-btn full-width"
            disabled={loading}
          >
            <LogIn size={18} />

            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p className="auth-footer">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Cloud, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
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

    if (form.password.length < 8) {
      return setError(
        "Password must contain at least 8 characters"
      );
    }

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match");
    }

    setLoading(true);

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password
      });

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.errors?.[0]?.message ||
        err.response?.data?.message ||
        "Registration failed"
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

        <h2>Manage incidents efficiently</h2>

        <p>
          Create your account and start monitoring
          your cloud infrastructure incidents.
        </p>
      </div>

      <div className="auth-content">
        <form
          className="auth-card"
          onSubmit={handleSubmit}
        >
          <h2>Create account</h2>

          <p className="muted">
            Get started with CloudOps
          </p>

          {error && (
            <div className="error-message">{error}</div>
          )}

          <label>Full name</label>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            minLength={2}
            maxLength={100}
            required
          />

          <label>Email address</label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
            required
          />

          <label>Confirm password</label>

          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm password"
            autoComplete="new-password"
            required
          />

          <button
            className="primary-btn full-width"
            disabled={loading}
          >
            <UserPlus size={18} />

            {loading
              ? "Creating account..."
              : "Create Account"}
          </button>

          <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/login">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
import { NavLink, useNavigate } from "react-router-dom";

import {
  Cloud,
  LayoutDashboard,
  AlertTriangle,
  LogOut
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <Cloud size={30} />
        <span>CloudOps</span>
      </div>

      <p className="sidebar-label">WORKSPACE</p>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/incidents">
          <AlertTriangle size={20} />
          <span>Incidents</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>

        <small>CloudOps v1.0</small>
      </div>
    </aside>
  );
}
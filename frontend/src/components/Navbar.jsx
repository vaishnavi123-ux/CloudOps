import { useAuth } from "../context/AuthContext";
import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="navbar">
      <div className="workspace-title">
        Cloud Operations Workspace
      </div>

      <div className="navbar-right">
        <span className="secure-label">
          <ShieldCheck size={17} />
          Secure Session
        </span>

        <div className="avatar">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <div className="user-details">
          <strong>{user?.name || "User"}</strong>
          <small>CloudOps User</small>
        </div>
      </div>
    </header>
  );
}
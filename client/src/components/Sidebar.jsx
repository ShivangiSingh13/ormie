import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Sidebar() {
  const { user } = useContext(AuthContext);

  return (
    <div className="sidebar">

      <h3 className="sidebar-title">Feed</h3>
      <Link className="sidebar-link" to="/dashboard">🏠 Home</Link>
      <Link className="sidebar-link" to="/trending">🔥 Trending</Link>
      <Link className="sidebar-link" to="/popular">⭐ Popular</Link>
      <Link className="sidebar-link" to="/new">🆕 New Posts</Link>

      <h3 className="sidebar-title">Community</h3>
      <Link className="sidebar-link" to="/categories">📂 Categories</Link>
      <Link className="sidebar-link" to="/myposts">👤 My Posts</Link>
      <Link className="sidebar-link" to="/saved">⭐ Saved Posts</Link>
      <Link className="sidebar-link" to="/activity">📜 Activity</Link>
      <Link className="sidebar-link" to="/messages">💬 Messages</Link>

      {user?.role === "admin" && (
        <>
          <h3 className="sidebar-title">Admin</h3>
          <Link className="sidebar-link" to="/admin/users">👥 Manage Users</Link>
          <Link className="sidebar-link" to="/admin/reports">🚨 Reports</Link>
        </>
      )}

    </div>
  );
}

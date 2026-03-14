import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import API from "../api/axios";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { dark, toggleTheme } = useContext(ThemeContext);

  const [open, setOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const roleLabel = user?.role === "admin" ? "Admin" : "User";

  /* ⭐ FETCH NOTIFICATIONS */
  const fetchNotifications = async () => {
    if (!user) return;
    try {
      const res = await API.get(`/notifications/${user._id}`);
      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  /* ⭐ AUTO REFRESH EVERY 10 SEC (REALTIME FEEL) */
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, [user]);

  /* ⭐ MARK ALL AS READ */
  const markRead = async () => {
    try {
      await API.put(`/notifications/read/${user._id}`);
      setNotifications([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <nav className="navbar">

      {/* LEFT */}
      <div className="nav-left">
        <Link to={user ? "/dashboard" : "/"} className="logo">
          FormieSync
        </Link>

        <input
          className="search"
          placeholder="Search posts..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          onKeyDown={(e)=>{
            if(e.key==="Enter" && search.trim()!==""){
              navigate(`/search?q=${search}`);
            }
          }}
        />

        {user && (
          <Link to="/create" className="create-btn">
            + Create Post
          </Link>
        )}
      </div>

      {/* RIGHT */}
      <div className="nav-right">

        {/* 🔔 NOTIFICATIONS */}
        {user && (
          <div className="notif-box">
            <span className="bell" onClick={() => setShowNotif(!showNotif)}>
              🔔
              {notifications.length > 0 && (
                <span className="notif-count">{notifications.length}</span>
              )}
            </span>

            {showNotif && (
              <div className="notif-dropdown">
                <div className="notif-header">
                  <h4>Notifications</h4>
                  {notifications.length > 0 && (
                    <button onClick={markRead}>Mark read</button>
                  )}
                </div>

                {notifications.length === 0 && (
                  <p>No notifications yet</p>
                )}

                {notifications.map(n => (
                  <div key={n._id} className="notif-item">
                    {n.text}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <button onClick={toggleTheme}>
          {dark ? "☀️" : "🌙"}
        </button>

        {user && (
          <span className={`role-badge role-${user.role || "user"}`}>
            {roleLabel}
          </span>
        )}

        {/* PROFILE */}
        {user && (
          <div className="profile-menu">
            <span onClick={() => setOpen(!open)}>👤</span>

            {open && (
              <div className="dropdown">
                <div className="dropdown-role">Signed in as {roleLabel}</div>
                <Link to="/profile">Profile</Link>
                <Link to="/settings">Settings</Link>
                <Link to="/help">Help Centre</Link>
                <button onClick={logout}>Logout</button>
              </div>
            )}
          </div>
        )}

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

      </div>
    </nav>
  );
}

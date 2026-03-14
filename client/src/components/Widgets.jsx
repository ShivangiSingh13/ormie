import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api/axios";

export default function Widgets() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPosts: 0,
    totalReports: 0,
    onlineUsers: 0
  });

  useEffect(() => {
    API.get("/admin/stats")
      .then(res => setStats(res.data))
      .catch(err => console.log(err));
  }, []);

  // heartbeat — tell server this user is active every 30 s
  useEffect(() => {
    if (!user) return;
    const beat = () => API.put("/users/heartbeat", { userId: user._id }).catch(() => {});
    beat();
    const interval = setInterval(beat, 30000);
    return () => clearInterval(interval);
  }, [user]);

  return (
    <div className="widgets">
      <h3>📊 Platform Stats</h3>

      <div style={{marginTop:"15px"}}>
        <p>👥 Users: <strong>{stats.totalUsers}</strong></p>
        <p>🟢 Online: <strong>{stats.onlineUsers}</strong></p>
        <p>📝 Posts: <strong>{stats.totalPosts}</strong></p>
        <p>🚨 Reports: <strong>
          {user?.role === "admin"
            ? <Link to="/admin/reports" style={{ color: "inherit" }}>{stats.totalReports}</Link>
            : stats.totalReports}
        </strong></p>
      </div>
    </div>
  );
}

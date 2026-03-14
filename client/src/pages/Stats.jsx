import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Stats() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPosts: 0,
    totalReports: 0
  });

  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    API.get("/admin/stats").then(res => setStats(res.data));

    const saved = JSON.parse(localStorage.getItem("savedPosts")) || [];
    setSavedCount(saved.length);
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>📊 Platform Statistics</h1>

      <div className="page-container">

        <div className="card">
          <h2>👥 Users</h2>
          <h1>{stats.totalUsers}</h1>
        </div>

        <div className="card">
          <h2>📝 Posts</h2>
          <h1>{stats.totalPosts}</h1>
        </div>

        <div className="card">
          <h2>🚨 Reports</h2>
          <h1>{stats.totalReports}</h1>
        </div>

        <div className="card">
          <h2>⭐ Saved Posts</h2>
          <h1>{savedCount}</h1>
        </div>

      </div>
    </div>
  );
}

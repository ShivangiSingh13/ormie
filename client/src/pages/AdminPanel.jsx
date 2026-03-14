import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

export default function AdminPanel() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPosts: 0,
    totalReports: 0
  });

  const fetchStats = async () => {
    try {
      const res = await API.get("/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      <div style={{display:"flex", gap:"20px", marginTop:"20px"}}>
        <div style={cardStyle}>
          <h2>Total Users</h2>
          <p>{stats.totalUsers}</p>
        </div>

        <div style={cardStyle}>
          <h2>Total Posts</h2>
          <p>{stats.totalPosts}</p>
        </div>

        <div style={cardStyle}>
          <h2>Total Reports</h2>
          <p>{stats.totalReports}</p>
          <Link to="/admin/reports">Review Reports</Link>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)"
};
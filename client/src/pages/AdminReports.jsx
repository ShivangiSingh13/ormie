import { useEffect,useState } from "react";
import API from "../api/axios";

export default function AdminReports(){
  const [reports,setReports] = useState([]);

  const fetchReports = async () => {
    try {
      const res = await API.get("/admin/reports");
      setReports(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(()=>{
    fetchReports();
  },[]);

  const dismissReport = async (reportId) => {
    try {
      await API.delete(`/admin/reports/${reportId}/dismiss`);
      setReports((current) => current.filter((report) => report._id !== reportId));
    } catch (err) {
      console.log(err);
      alert("Failed to dismiss report");
    }
  };

  const deleteReportedPost = async (reportId) => {
    try {
      await API.delete(`/admin/reports/${reportId}/delete-post`);
      setReports((current) => current.filter((report) => report._id !== reportId));
    } catch (err) {
      console.log(err);
      alert("Failed to delete reported post");
    }
  };

  return (
    <div style={{padding:"30px"}}>
      <h1>🚨 Reports Panel</h1>
      {reports.length === 0 && <p>No pending reports.</p>}
      {reports.map(r=>(
        <div key={r._id} className="card">
          <h3>{r.post?.title || "Reported post unavailable"}</h3>
          <p><b>Reason:</b> {r.reason}</p>
          <p><b>Reported Post ID:</b> {r.postId}</p>
          {r.post?.userName && <p><b>Author:</b> {r.post.userName}</p>}
          {r.post?.description && <p>{r.post.description}</p>}

          <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
            <button onClick={() => dismissReport(r._id)}>Dismiss Report</button>
            <button onClick={() => deleteReportedPost(r._id)}>Delete Post</button>
          </div>
        </div>
      ))}
    </div>
  );
}

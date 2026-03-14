import { useEffect, useState } from "react";
import API from "../api/axios";
import ForumCard from "../components/ForumCard";
import Sidebar from "../components/Sidebar";
import Widgets from "../components/Widgets";

export default function Dashboard() {
  const [forums, setForums] = useState([]);

  const fetchForums = async () => {
    try {
      const res = await API.get("/forum");
      const allPosts = res.data;
      const pinnedPosts = allPosts.filter((p) => p.pinned);
      const regularPosts = allPosts.filter((p) => !p.pinned);
      setForums([...pinnedPosts, ...regularPosts]);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchForums();
  }, []);

  return (
    <div className="page-container">
      
      <Sidebar />

      <div className="feed">
        <h1 style={{ marginBottom: "20px" }}>Community Feed</h1>

        {forums.length === 0 ? (
          <p>No posts yet. Create the first post 🚀</p>
        ) : (
          forums.map(post => (
            <ForumCard
              key={post._id}
              post={post}
              fetchForums={fetchForums}
            />
          ))
        )}

      </div>

      <Widgets />

    </div>
  );
}

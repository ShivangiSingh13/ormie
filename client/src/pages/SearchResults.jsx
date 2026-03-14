import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";
import ForumCard from "../components/ForumCard";

export default function SearchResults() {
  const query = new URLSearchParams(useLocation().search).get("q");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      setLoading(true);

      // 🔥 REAL BACKEND SEARCH
      const res = await API.get(`/search?q=${query}`);

      setPosts(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query) fetchPosts();
  }, [query]);

  return (
    <div style={{ padding: "30px", maxWidth:"900px", margin:"auto" }}>
      <h1>🔎 Search Results</h1>
      <p>Showing results for: <b>{query}</b></p>

      {loading && <p>Searching posts...</p>}

      {!loading && posts.length === 0 && (
        <p>No posts found 😢</p>
      )}

      {!loading &&
        posts.map(post => (
          <ForumCard
            key={post._id}
            post={post}
            fetchForums={fetchPosts}
          />
        ))}
    </div>
  );
}

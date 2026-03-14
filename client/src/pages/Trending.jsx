import { useEffect, useState } from "react";
import API from "../api/axios";
import ForumCard from "../components/ForumCard";

export default function Trending() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await API.get("/forum");
    setPosts(res.data); // newest first already
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div style={{padding:"30px"}}>
      <h1>🔥 Trending Posts</h1>
      {posts.map(post => (
        <ForumCard key={post._id} post={post} fetchForums={fetchPosts}/>
      ))}
    </div>
  );
}

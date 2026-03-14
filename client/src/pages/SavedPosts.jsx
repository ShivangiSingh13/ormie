import { useEffect, useState } from "react";
import API from "../api/axios";
import ForumCard from "../components/ForumCard";

export default function SavedPosts() {
  const [posts, setPosts] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchSaved = async () => {
      const res = await API.get(`/users/saved/${user._id}`);
      setPosts(res.data);
    };
    fetchSaved();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>⭐ Saved Posts</h1>
      {posts.map(post => (
        <ForumCard key={post._id} post={post} fetchForums={()=>{}}/>
      ))}
    </div>
  );
}
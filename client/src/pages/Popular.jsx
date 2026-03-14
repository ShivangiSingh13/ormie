import { useEffect, useState } from "react";
import API from "../api/axios";
import ForumCard from "../components/ForumCard";

export default function Popular() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await API.get("/forum");
    setPosts(res.data.reverse());
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div style={{padding:"30px"}}>
      <h1>⭐ Popular Posts</h1>
      {posts.map(post => (
        <ForumCard key={post._id} post={post} fetchForums={fetchPosts}/>
      ))}
    </div>
  );
}

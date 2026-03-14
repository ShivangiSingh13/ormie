import { useEffect, useState } from "react";
import API from "../api/axios";
import ForumCard from "../components/ForumCard";

export default function MyPosts() {
  const [posts, setPosts] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchPosts = async () => {
    const res = await API.get("/forum");
    const myPosts = res.data.filter(p => p.authorId === user._id);
    setPosts(myPosts);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div style={{padding:"30px"}}>
      <h1>👤 My Posts</h1>

      {posts.length === 0 ? (
        <p>You haven't created any posts yet.</p>
      ) : (
        posts.map(post => (
          <ForumCard key={post._id} post={post} fetchForums={fetchPosts}/>
        ))
      )}
    </div>
  );
}

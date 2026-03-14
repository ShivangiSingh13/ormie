import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import MDEditor from "@uiw/react-md-editor";

export default function CreateForum() {
  const navigate = useNavigate();

  const [post, setPost] = useState({
    title: "",
    description: "",
    imageUrl: "",
    linkUrl: "",
    category: "General",
    tags: ""
  });

  const createPost = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      await API.post("/forum", {
        ...post,
        tags: post.tags ? post.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
        userId: user._id,
        userName: user.name
      });

      alert("Post created!");
      navigate("/dashboard");
    } catch (err) {
      alert("Create failed");
    }
  };

  return (
    <div style={{ padding:"20px", maxWidth:"600px", margin:"auto" }}>
      <h2>Create New Post</h2>

      <form onSubmit={createPost}>

        <input
          placeholder="Post Title"
          value={post.title}
          onChange={(e)=>setPost({...post,title:e.target.value})}
        /><br/><br/>

        <div data-color-mode="light">
          <MDEditor
            value={post.description}
            onChange={(val) => setPost({...post, description: val || ""})}
            preview="edit"
            height={200}
          />
        </div><br/>

        {/* ⭐ CATEGORY DROPDOWN */}
        <select
          value={post.category}
          onChange={(e)=>setPost({...post,category:e.target.value})}
        >
          <option>General</option>
          <option>Programming</option>
          <option>College</option>
          <option>Career</option>
          <option>Projects</option>
          <option>Help</option>
        </select><br/><br/>

        <input
          placeholder="Image URL (optional)"
          value={post.imageUrl}
          onChange={(e)=>setPost({...post,imageUrl:e.target.value})}
        /><br/><br/>

        <input
          placeholder="External Link (optional)"
          value={post.linkUrl}
          onChange={(e)=>setPost({...post,linkUrl:e.target.value})}
        /><br/><br/>

        <input
          placeholder="Tags (comma-separated, e.g. tips, career, exam)"
          value={post.tags}
          onChange={(e)=>setPost({...post,tags:e.target.value})}
        /><br/><br/>

        <button>Create Post</button>
      </form>
    </div>
  );
}

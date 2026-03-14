import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import MDEditor from "@uiw/react-md-editor";

export default function EditForum() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState({
    title: "",
    description: "",
    imageUrl: "",
    linkUrl: ""
  });

  // load existing post
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await API.get("/forum");
        const found = res.data.find(p => p._id === id);
        if (found) setPost(found);
      } catch (err) {
        console.log(err);
      }
    };
    fetchPost();
  }, [id]);

  // update post
  const updatePost = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      await API.put(`/forum/${id}`, {
        ...post,
        userId: user._id,
        role: user.role
      });

      alert("Post Updated!");
      navigate("/dashboard");

    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth:"600px", margin:"auto" }}>
      <h2>Edit Post</h2>

      <form onSubmit={updatePost}>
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
        </div><br/><br/>

        <input
          placeholder="Image URL"
          value={post.imageUrl}
          onChange={(e)=>setPost({...post,imageUrl:e.target.value})}
        /><br/><br/>

        <input
          placeholder="External Link"
          value={post.linkUrl}
          onChange={(e)=>setPost({...post,linkUrl:e.target.value})}
        /><br/><br/>

        <button>Update Post</button>
      </form>
    </div>
  );
}

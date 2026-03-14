import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";
import MDEditor from "@uiw/react-md-editor";

export default function PostDetails() {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  const [post, setPost] = useState({});
  const [comments, setComments] = useState([]);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [text, setText] = useState("");
  const [isFollowing, setIsFollowing] = useState(false);

  // 1️⃣ GET POST + COMMENTS
  const fetchPost = async () => {
    const res = await API.get("/forum");
    const found = res.data.find(p => p._id === id);
    setPost(found || {});
  };

  const fetchComments = async () => {
    const res = await API.get(`/comments/nested/${id}`);
    setComments(res.data);
  };

  // 2️⃣ CHECK FOLLOW STATUS (separate function ⭐)
  const checkFollowStatus = async (authorId) => {
    if (!user || !authorId) return;

    try {
      const res = await API.get(`/users/isFollowing/${authorId}/${user._id}`);
      setIsFollowing(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPost();
    fetchComments();
    if (id) {
      API.put(`/forum/${id}/view`, {}).catch(() => {});
    }
  }, [id]);

  // ⚠️ run ONLY when post loads
  useEffect(() => {
    if (post.authorId) {
      checkFollowStatus(post.authorId);
    }
  }, [post]);

  // ❤️ LIKE / DISLIKE
  const vote = async (type) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please log in to vote");
      return;
    }
    await API.put(`/forum/${id}/vote`, { type, userId: user._id });
    fetchPost();
  };

  // ⭐ SAVE POST
  const savePost = async () => {
    await API.put(`/users/save/${id}`, { userId: user._id });
    alert("Saved ⭐");
  };

  // 🔥 FOLLOW / UNFOLLOW TOGGLE (REAL FIX)
  const toggleFollow = async () => {
    if (!user) {
      alert("Please log in before following authors");
      return;
    }
    try {
      if (isFollowing) {
        await API.put(`/users/unfollow/${post.authorId}`, {
          userId: user._id,
        });
        alert("Unfollowed ❌");
      } else {
        await API.put(`/users/follow/${post.authorId}`, {
          userId: user._id,
        });
        alert("Followed 👥");
      }

      // refresh status from server instead of trusting local toggle
      checkFollowStatus(post.authorId);
    } catch (err) {
      console.log(err);
      alert("Follow action failed");
    }
  };

  // 💬 ADD COMMENT
  const addComment = async () => {
    if (!text && !replyText) return;

    const commentText = replyingTo ? replyText : text;
    if (!commentText) return;

    try {
      await API.post("/comments", {
        postId: id,
        text: commentText,
        userId: user._id,
        userName: user.name,
        parentId: replyingTo || null
      });

      setText("");
      setReplyText("");
      setReplyingTo(null);
      fetchComments();
    } catch (err) {
      console.log(err);
    }
  };

  // ❌ DELETE COMMENT
  const deleteComment = async (commentId) => {
    await API.delete(`/comments/${commentId}`, {
      data: { role: user.role },
    });
    fetchComments();
  };

  // 👍 LIKE COMMENT
  const likeComment = async (commentId) => {
    if (!user) return alert("Please log in to like comments");
    try {
      const res = await API.put(`/comments/${commentId}/like`, { userId: user._id });
      setComments((prev) =>
        prev.map((c) => (c._id === commentId ? res.data : c))
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "800px", margin: "auto" }}>
      <h1>{post.title}</h1>
      <p>✍️ by {post.userName}</p>
      {post.views !== undefined && <p style={{ fontSize: "13px", opacity: 0.6 }}>👁️ {post.views} views</p>}
      <div data-color-mode="light">
        <MDEditor.Markdown source={post.description || ""} style={{ background: "transparent", color: "inherit", padding: 0 }} />
      </div>

      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt=""
          style={{ width: "100%", borderRadius: "10px" }}
        />
      )}

      <br /><br />

      {/* ACTION BAR */}
      <div style={{ display: "flex", gap: "15px" }}>
        <button onClick={() => vote("like")}>👍 {Array.isArray(post.likes) ? post.likes.length : post.likes || 0}</button>
        <button onClick={() => vote("dislike")}>👎 {Array.isArray(post.dislikes) ? post.dislikes.length : post.dislikes || 0}</button>
        <button onClick={savePost}>⭐ Save</button>

        <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert("Link copied! 🔗"); }}>🔗 Share</button>

        {/* ⭐ TOGGLE BUTTON */}
        {user && (
          <button onClick={toggleFollow}>
            {isFollowing ? "❌ Unfollow Author" : "👥 Follow Author"}
          </button>
        )}
      </div>

      {/* TAGS */}
      {Array.isArray(post.tags) && post.tags.length > 0 && (
        <div style={{ marginTop: "12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {post.tags.map((tag) => (
            <span key={tag} style={tagStyle}>#{tag}</span>
          ))}
        </div>
      )}

      <hr />

      <h2>💬 Comments</h2>

      {replyingTo ? (
        <div style={{ background: "#f0f0f0", padding: "10px", borderRadius: "6px", marginBottom: "10px" }}>
          <p style={{ margin: "0 0 8px 0", fontSize: "13px" }}>Replying to comment ID: {replyingTo}</p>
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write your reply..."
            style={{ width: "100%", padding: "10px", boxSizing: "border-box" }}
          />
          <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
            <button onClick={addComment}>Post Reply</button>
            <button onClick={() => { setReplyingTo(null); setReplyText(""); }} style={{ background: "#ccc" }}>Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a comment..."
            style={{ width: "100%", padding: "10px" }}
          />
          <br />
          <button onClick={addComment}>Post Comment</button>
        </>
      )}

      {comments.map((c) => (
        <div key={c._id}>
          <div style={commentStyle}>
            <b>{c.userName}</b>
            <p>{c.text}</p>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <button
                onClick={() => likeComment(c._id)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text)", padding: 0, fontSize: "14px" }}
              >
                👍 {Array.isArray(c.likes) ? c.likes.length : 0}
              </button>
              <button onClick={() => setReplyingTo(c._id)} style={{ fontSize: "12px", padding: "4px 8px" }}>Reply</button>
              {(user?.role === "admin" || user?._id === c.userId) && (
                <button onClick={() => deleteComment(c._id)} style={{ fontSize: "12px", padding: "4px 8px", background: "#ef4444" }}>🗑 Delete</button>
              )}
            </div>
          </div>
          {Array.isArray(c.replies) && c.replies.length > 0 && (
            <div style={{ marginLeft: "20px" }}>
              {c.replies.map((reply) => (
                <div key={reply._id} style={{ ...commentStyle, opacity: 0.9, marginTop: "8px" }}>
                  <b>{reply.userName}</b> <span style={{ fontSize: "11px", opacity: 0.6 }}>↳ reply</span>
                  <p>{reply.text}</p>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => likeComment(reply._id)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text)", padding: 0, fontSize: "12px" }}
                    >
                      👍 {Array.isArray(reply.likes) ? reply.likes.length : 0}
                    </button>
                    {(user?.role === "admin" || user?._id === reply.userId) && (
                      <button onClick={() => deleteComment(reply._id)} style={{ fontSize: "12px", padding: "4px 8px", background: "#ef4444" }}>🗑 Delete</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const commentStyle = {
  background: "#fff",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "8px",
};

const tagStyle = {
  background: "var(--button)",
  color: "white",
  padding: "4px 10px",
  borderRadius: "999px",
  fontSize: "13px",
};


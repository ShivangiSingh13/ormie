import { Link } from "react-router-dom";
import API from "../api/axios";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { logActivity } from "../utils/activityLogger";

export default function ForumCard({ post, fetchForums }) {
  const { user } = useContext(AuthContext);
  const [voteState, setVoteState] = useState({
    likes: post.likes ?? [],
    dislikes: post.dislikes ?? [],
  });
  const [commentCount, setCommentCount] = useState(0);

  const canModify =
    user?.role === "admin" || user?._id === post.authorId;

  useEffect(() => {
    setVoteState({
      likes: post.likes ?? [],
      dislikes: post.dislikes ?? [],
    });
    fetchCommentCount();
  }, [post._id, post.likes, post.dislikes]);

  const fetchCommentCount = async () => {
    try {
      const res = await API.get(`/comments/${post._id}`);
      setCommentCount(Array.isArray(res.data) ? res.data.length : 0);
    } catch (err) {
      console.log("Comment count fetch failed:", err);
    }
  };

  const getVoteCount = (votes) => {
    if (Array.isArray(votes)) return votes.length;
    return typeof votes === "number" ? votes : 0;
  };

  /* DELETE POST */
  const deletePost = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    await API.delete(`/forum/${post._id}`, {
      data: { userId: user._id, role: user.role }
    });

    logActivity("You deleted a post");
    fetchForums();
  };

  /* FOLLOW / UNFOLLOW USER (toggle) */
  const [isFollowing, setIsFollowing] = useState(false);

  const checkFollow = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !post.authorId) return;
    try {
      const res = await API.get(`/users/isFollowing/${post.authorId}/${user._id}`);
      setIsFollowing(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    checkFollow();
  }, [post]);

  const followUser = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Log in to follow");

    try {
      if (isFollowing) {
        await API.put(`/users/unfollow/${post.authorId}`, { userId: user._id });
        setIsFollowing(false);
        alert("Unfollowed user ❌");
      } else {
        await API.put(`/users/follow/${post.authorId}`, { userId: user._id });
        setIsFollowing(true);
        alert("Followed user 👥");
      }
    } catch (err) {
      console.log(err);
      alert("Follow failed");
    }
  };

  /* SAVE POST */
  const savePost = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      await API.put(`/users/save/${post._id}`, {
        userId: user._id
      });
      alert("Saved to bookmarks ⭐");
    } catch {
      alert("Save failed");
    }
  };

  /* VOTE */
  const vote = async (type) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Please log in to vote");
    try {
      const res = await API.put(`/forum/${post._id}/vote`, { type, userId: user._id });
      setVoteState({
        likes: res.data.likes ?? [],
        dislikes: res.data.dislikes ?? [],
      });

      if (typeof fetchForums === "function") {
        fetchForums();
      }
    } catch {
      alert("Voting failed");
    }
  };

  /* SHARE POST */
  const sharePost = () => {
    navigator.clipboard.writeText(`${window.location.origin}/post/${post._id}`);
    alert("Link copied! 🔗");
  };

  /* REPORT */
  const report = async () => {
    await API.post("/report", {
      postId: post._id,
      reason:"Inappropriate"
    });
    alert("Reported 🚨");
  };

  return (
    <div className="card">

      {/* POST TITLE */}
      <Link to={`/post/${post._id}`} className="post-title">
        <h2>{post.title}</h2>
      </Link>

      {/* AUTHOR + FOLLOW */}
      <p>
        by <b><Link to={`/user/${post.authorId}`} style={{ color: "inherit" }}>{post.userName}</Link></b>
        {user && user._id !== post.authorId && (
          <button onClick={followUser} style={{ marginLeft: "10px" }}>
            {isFollowing ? "❌ Unfollow" : "👥 Follow"}
          </button>
        )}
      </p>

      <p className="post-desc">{post.description}</p>

      {post.imageUrl && (
        <img src={post.imageUrl} alt="" className="post-image"/>
      )}

      {post.linkUrl && (
        <a href={post.linkUrl} target="_blank" className="post-link">
          🔗 Visit Link
        </a>
      )}

      {/* TAGS */}
      {Array.isArray(post.tags) && post.tags.length > 0 && (
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "10px", marginBottom: "10px" }}>
          {post.tags.map((tag) => (
            <span key={tag} style={{ background: "var(--button)", color: "white", padding: "3px 8px", borderRadius: "999px", fontSize: "12px" }}>#{tag}</span>
          ))}
        </div>
      )}

      {/* ACTION BAR */}
      <div className="post-actions">
        <button onClick={() => vote("like")}>
          👍 {getVoteCount(voteState.likes)}
        </button>

        <button onClick={() => vote("dislike")}>
          👎 {getVoteCount(voteState.dislikes)}
        </button>

        <Link to={`/post/${post._id}`} className="action-link">
          💬 {commentCount}
        </Link>

        <button onClick={sharePost}>🔗</button>
        <button onClick={report}>🚨</button>
        <button onClick={savePost}>⭐</button>

        {canModify && (
          <>
            <Link to={`/edit/${post._id}`} className="action-link">✏️</Link>
            <button onClick={deletePost}>🗑</button>
          </>
        )}
      </div>

    </div>
  );
}
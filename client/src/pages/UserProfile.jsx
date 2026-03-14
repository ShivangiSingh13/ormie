import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function UserProfile() {
  const { id } = useParams();
  const me = JSON.parse(localStorage.getItem("user")) || {};

  const [profile, setProfile] = useState(null);
  const [postCount, setPostCount] = useState(0);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [profileRes, postsRes, followRes, likesRes] = await Promise.all([
          API.get(`/users/profile/${id}`),
          API.get("/forum"),
          API.get(`/users/isFollowing/${id}/${me._id}`),
          API.get(`/users/${id}/likes`),
        ]);

        setProfile(profileRes.data);
        const myPosts = postsRes.data.filter(p => p.authorId === id);
        setPostCount(myPosts.length);
        setIsFollowing(followRes.data);
        setLikeCount(likesRes.data.likes);

        // check if already liked
        const alreadyLiked = profileRes.data.likes?.map(String).includes(String(me._id));
        setIsLiked(!!alreadyLiked);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();
  }, [id]);

  const toggleFollow = async () => {
    try {
      if (isFollowing) {
        await API.put(`/users/unfollow/${id}`, { userId: me._id });
        setIsFollowing(false);
      } else {
        await API.put(`/users/follow/${id}`, { userId: me._id });
        setIsFollowing(true);
      }
    } catch (err) {
      alert("Follow action failed");
    }
  };

  const toggleLike = async () => {
    try {
      const res = await API.put(`/users/${id}/like-profile`, { userId: me._id });
      setIsLiked(res.data.liked);
      setLikeCount(res.data.likes);
    } catch (err) {
      alert(err.response?.data?.message || "Like failed");
    }
  };

  if (!profile) return <div style={{ padding: "40px" }}>Loading profile...</div>;

  const isSelf = String(me._id) === String(id);

  return (
    <div style={{ padding: "30px", maxWidth: "700px", margin: "auto" }}>
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <img
          src={profile.avatar || "https://i.imgur.com/HeIi0wU.png"}
          alt="avatar"
          style={{ width: "110px", height: "110px", borderRadius: "50%", objectFit: "cover", marginBottom: "12px" }}
        />
        <h1>{profile.name}</h1>
        <p>{profile.email}</p>
        <p>Role: {profile.role}</p>
        {profile.website && (
          <p>
            🔗 <a href={profile.website.startsWith("http") ? profile.website : `https://${profile.website}`} target="_blank" rel="noreferrer" style={{ color: "var(--button)" }}>{profile.website}</a>
          </p>
        )}

        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginTop: "14px" }}>
          <span style={{ padding: "6px 14px", background: "var(--card)", borderRadius: "8px" }}>
            👥 Followers: {profile.followers?.length ?? 0}
          </span>
          <span style={{ padding: "6px 14px", background: "var(--card)", borderRadius: "8px" }}>
            ➡️ Following: {profile.following?.length ?? 0}
          </span>
          <span style={{ padding: "6px 14px", background: "var(--card)", borderRadius: "8px" }}>
            📝 Posts: {postCount}
          </span>

          {!isSelf && (
            <>
              <button onClick={toggleFollow} style={{ background: isFollowing ? "#6b7280" : "var(--button)" }}>
                {isFollowing ? "✅ Following" : "👥 Follow"}
              </button>
              <button onClick={toggleLike} style={{ background: isLiked ? "#ef4444" : "#6b7280" }}>
                ❤️ {isLiked ? "Liked" : "Like"} ({likeCount})
              </button>
              <button onClick={() => window.location.href = `/messages/${id}`} style={{ background: "#3b82f6" }}>
                💬 Message
              </button>
            </>
          )}

          {isSelf && (
            <span style={{ padding: "6px 14px", background: "var(--card)", borderRadius: "8px", opacity: 0.7 }}>
              ❤️ Likes: {likeCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

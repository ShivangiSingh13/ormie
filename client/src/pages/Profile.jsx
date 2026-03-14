import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")) || {};
  
  if (!user._id) {
    return (
      <div style={{padding:"40px"}}>
        <h2>Please login to view profile</h2>
      </div>
    );
  }

  const [postCount, setPostCount] = useState(0);
  const [savedCount, setSavedCount] = useState(0);
  const [activityCount, setActivityCount] = useState(0);
  const [avatar, setAvatar] = useState(user.avatar || "");
  const [bio, setBio] = useState(localStorage.getItem("bio") || "");
  const [website, setWebsite] = useState(user.website || localStorage.getItem("website") || "");
  const [followers, setFollowers] = useState(0);
  const [following, setFollowing] = useState(0);
  const [profileLikes, setProfileLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await API.post("/upload", formData, { headers: { "Content-Type": "multipart/form-data" } });
      const avatarUrl = res.data.filename ? `/uploads/${res.data.filename}` : res.data.url;
      await API.put(`/users/avatar/${user._id}`, { avatarUrl });
      setAvatar(avatarUrl);
      alert("Avatar updated!");
    } catch (err) {
      alert("Upload failed");
    }
  };

  const saveBio = () => {
    localStorage.setItem("bio", bio);
    alert("Bio updated!");
  };

  const saveWebsite = async () => {
    try {
      await API.put(`/users/website/${user._id}`, { website });
      localStorage.setItem("website", website);
      alert("Website saved!");
    } catch (err) {
      alert("Failed to save website");
    }
  };

  const saveAvatar = () => {
    localStorage.setItem("avatar", avatar);
    alert("Avatar saved!");
  };

  const likeProfile = async () => {
    try {
      const res = await API.put(`/users/${user._id}/like-profile`, { userId: user._id });
      setIsLiked(!isLiked);
      setProfileLikes(res.data.likes);
    } catch (err) {
      console.log(err);
      alert("Failed to like profile");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // POSTS COUNT
        const res = await API.get("/forum");
        const myPosts = res.data.filter(p => p.authorId === user._id);
        setPostCount(myPosts.length);

        // FOLLOW COUNT ⭐
        const followRes = await API.get(`/users/follow-count/${user._id}`);
        setFollowers(followRes.data.followers);
        setFollowing(followRes.data.following);

        // PROFILE LIKES
        const likesRes = await API.get(`/users/${user._id}/likes`);
        setProfileLikes(likesRes.data.likes);

        // SAVED + ACTIVITY
        const saved = JSON.parse(localStorage.getItem("savedPosts")) || [];
        setSavedCount(saved.length);

        const activity = JSON.parse(localStorage.getItem("activity")) || [];
        setActivityCount(activity.length);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding:"30px", maxWidth:"800px", margin:"auto" }}>
      <div style={{textAlign:"center", marginBottom:"20px"}}>
        <img
          src={avatar || "https://i.imgur.com/HeIi0wU.png"}
          alt="avatar"
          style={{
            width:"120px",
            height:"120px",
            borderRadius:"50%",
            objectFit:"cover",
            marginBottom:"10px"
          }}
        />
        <h1>{user.name}</h1>
        <p>{user.email}</p>
        <p>Role: {user.role}</p>
        {website && (
          <p>
            🔗 <a href={website.startsWith("http") ? website : `https://${website}`} target="_blank" rel="noreferrer" style={{ color: "var(--button)" }}>{website}</a>
          </p>
        )}

        <div style={{textAlign:"center", marginTop:"10px"}}>
          <div style={{display:"flex", gap:"16px", justifyContent:"center", flexWrap:"wrap"}}>
            <button onClick={()=>navigate("/followers")}>
              👥 Followers: {followers}
            </button>
            <button onClick={()=>navigate("/following")}>
              ➡️ Following: {following}
            </button>
            <button disabled title="Others can like your profile" style={{ background: "#6b7280", opacity: 0.7, cursor: "not-allowed" }}>
              ❤️ Likes: {profileLikes}
            </button>
            <Link to="/settings">
              <button>⚙️ Edit Profile</button>
            </Link>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="page-container">
        <div className="card">
          <h3>Posts</h3>
          <h1>{postCount}</h1>
        </div>

        <div className="card">
          <h3>Saved</h3>
          <h1>{savedCount}</h1>
        </div>

        <div className="card">
          <h3>Activity</h3>
          <h1>{activityCount}</h1>
        </div>
      </div>

      {/* BIO */}
      <div className="card">
        <h3>Bio</h3>
        <textarea
          value={bio}
          onChange={(e)=>setBio(e.target.value)}
          placeholder="Write something about yourself..."
        />
        <button onClick={saveBio}>Save Bio</button>
      </div>

      {/* PROFILE PICTURE */}
      <div className="card">
        <h3>Profile Picture</h3>
        <input 
          type="file" 
          accept="image/*"
          onChange={handleAvatarUpload}
        />
        <button onClick={saveAvatar}>Save Avatar</button>
      </div>

      {/* WEBSITE URL */}
      <div className="card">
        <h3>Website / Social Link</h3>
        <input
          type="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          placeholder="https://yourwebsite.com"
          style={{ width: "100%", padding: "8px", boxSizing: "border-box", marginBottom: "8px" }}
        />
        <button onClick={saveWebsite}>Save Website</button>
      </div>

      {/* QUICK LINKS */}
      <div className="card">
        <h3>Quick Actions</h3>
        <Link to="/myposts">My Posts</Link> |{" "}
        <Link to="/activity">Activity</Link> |{" "}
        <Link to="/settings">Settings</Link>
      </div>
    </div>
  );
}

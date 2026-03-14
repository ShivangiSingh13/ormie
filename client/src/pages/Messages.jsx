import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

export default function Messages() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    API.get(`/users/inbox/${user._id}`)
      .then(res => setConversations(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "30px", maxWidth: "700px", margin: "auto" }}>
      <h2>💬 Messages</h2>
      {conversations.length === 0 && <p style={{ opacity: 0.6 }}>No conversations yet. Visit someone’s profile and send them a message.</p>}
      {conversations.map(({ user: other, lastMessage, unread }) => (
        <Link to={`/messages/${other._id}`} key={other._id} style={{ textDecoration: "none", color: "inherit" }}>
          <div className="card" style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "10px" }}>
            <img src={other.avatar || "https://i.imgur.com/HeIi0wU.png"} alt="" style={{ width: 46, height: 46, borderRadius: "50%", objectFit: "cover" }} />
            <div style={{ flex: 1 }}>
              <b>{other.name}</b>
              {unread > 0 && <span style={{ marginLeft: 8, background: "#ef4444", color: "white", borderRadius: "999px", padding: "2px 8px", fontSize: 12 }}>{unread} new</span>}
              <p style={{ margin: 0, fontSize: 13, opacity: 0.7 }}>{lastMessage.text.slice(0, 60)}{lastMessage.text.length > 60 ? "..." : ""}</p>
            </div>
            <span style={{ fontSize: 12, opacity: 0.5 }}>›</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

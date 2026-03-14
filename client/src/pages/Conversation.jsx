import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function Conversation() {
  const { otherId } = useParams();
  const me = JSON.parse(localStorage.getItem("user")) || {};
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [otherUser, setOtherUser] = useState(null);
  const bottomRef = useRef(null);

  const fetchMessages = async () => {
    try {
      const res = await API.get(`/users/conversation/${me._id}/${otherId}`);
      setMessages(res.data);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    } catch (err) { console.log(err); }
  };

  useEffect(() => {
    API.get(`/users/profile/${otherId}`).then(r => setOtherUser(r.data)).catch(() => {});
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [otherId]);

  const sendMsg = async () => {
    if (!text.trim()) return;
    try {
      await API.post("/users/messages", { senderId: me._id, senderName: me.name, receiverId: otherId, text });
      setText("");
      fetchMessages();
    } catch (err) { alert("Send failed"); }
  };

  return (
    <div style={{ padding: "24px", maxWidth: "700px", margin: "auto" }}>
      <h2>💬 Chat with {otherUser?.name || "..."}</h2>
      <div style={{ background: "var(--card)", borderRadius: "10px", padding: "16px", minHeight: "300px", maxHeight: "500px", overflowY: "auto", marginBottom: "12px" }}>
        {messages.length === 0 && <p style={{ opacity: 0.5, textAlign: "center" }}>No messages yet. Say hi!</p>}
        {messages.map(msg => {
          const isMine = msg.senderId === me._id;
          return (
            <div key={msg._id} style={{ display: "flex", justifyContent: isMine ? "flex-end" : "flex-start", marginBottom: "10px" }}>
              <div style={{ background: isMine ? "var(--button)" : "#e5e7eb", color: isMine ? "white" : "#111", padding: "8px 14px", borderRadius: "18px", maxWidth: "70%", fontSize: "14px", wordBreak: "break-word" }}>
                {msg.text}
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMsg()}
          placeholder="Type a message..."
          style={{ flex: 1, padding: "10px" }}
        />
        <button onClick={sendMsg}>Send ➤</button>
      </div>
    </div>
  );
}

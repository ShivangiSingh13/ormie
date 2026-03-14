import { useEffect, useState } from "react";
import API from "../api/axios";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const banUser = async (userId, isBanned) => {
    try {
      await API.put(`/admin/ban-user/${userId}`);
      fetchUsers();
    } catch (err) {
      alert("Ban action failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Users</h1>

      {users.length === 0 ? (
        <p>No users yet</p>
      ) : (
        users.map(user => (
          <div key={user._id} style={{...cardStyle, opacity: user.banned ? 0.5 : 1, borderLeft: user.banned ? "4px solid red" : "none", paddingLeft: user.banned ? "11px" : "15px"}}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>Role: {user.role}</p>
            {user.banned && <p style={{ color: "red", fontWeight: "bold" }}>🚫 BANNED</p>}
            <button onClick={() => banUser(user._id, user.banned)} style={{ background: user.banned ? "#22c55e" : "#ef4444" }}>
              {user.banned ? "Unban User" : "Ban User"}
            </button>
          </div>
        ))
      )}
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "15px",
  margin: "10px",
  borderRadius: "8px",
  boxShadow: "0 0 5px rgba(0,0,0,0.1)"
};

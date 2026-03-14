import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Settings() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const navigate = useNavigate();

  if (!user || !user._id) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>Please login to access settings</h2>
      </div>
    );
  }

  const [name, setName] = useState(user.name || "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  const saveName = () => {
    const updatedUser = { ...user, name };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    alert("Name updated! Refresh page to see changes.");
  };

  const clearSavedPosts = () => {
    localStorage.removeItem("savedPosts");
    alert("Saved posts cleared");
  };

  const clearActivity = () => {
    localStorage.removeItem("activity");
    alert("Activity cleared");
  };

  const changePassword = async () => {
    if (!oldPassword || !newPassword) return alert("Fill in both password fields");
    try {
      const res = await API.put("/auth/change-password", {
        userId: user._id,
        oldPassword,
        newPassword
      });
      setPwMsg(res.data.message || "Password updated!");
      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      setPwMsg(err.response?.data?.message || "Failed to change password");
    }
  };

  const deleteAccount = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your account? This cannot be undone."
    );
    if (!confirmed) return;
    try {
      await API.delete(`/users/${user._id}`);
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      navigate("/");
      window.location.reload();
    } catch (err) {
      alert("Delete account failed");
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "500px", margin: "auto" }}>
      <h1>⚙️ Settings</h1>

      <div className="card">
        <h3>Update Name</h3>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter new name"
        />
        <button onClick={saveName}>Save</button>
      </div>

      <div className="card">
        <h3>Clear Saved Posts</h3>
        <button onClick={clearSavedPosts}>Clear</button>
      </div>

      <div className="card">
        <h3>Clear Activity</h3>
        <button onClick={clearActivity}>Clear</button>
      </div>

      <div className="card">
        <h3>🔑 Change Password</h3>
        <input
          type="password"
          placeholder="Current password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="New password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        {pwMsg && <p style={{ color: pwMsg.includes("updated") ? "green" : "red", marginTop: "8px" }}>{pwMsg}</p>}
        <button onClick={changePassword} style={{ marginTop: "10px" }}>Update Password</button>
      </div>

      <div className="card">
        <h3>🗑️ Delete Account</h3>
        <p style={{ fontSize: "13px", opacity: 0.7 }}>This permanently deletes your account and cannot be undone.</p>
        <button onClick={deleteAccount} style={{ background: "#dc2626" }}>Delete My Account</button>
      </div>
    </div>
  );
}
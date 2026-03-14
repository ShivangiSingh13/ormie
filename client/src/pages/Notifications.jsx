import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Notifications() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await API.get(`/notifications/${user._id}`);
      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000); // auto refresh
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{padding:"30px", maxWidth:"800px", margin:"auto"}}>
      <h1>🔔 Notifications</h1>

      {notifications.length === 0 ? (
        <p>No notifications yet.</p>
      ) : (
        notifications.map(n => (
          <div key={n._id} className="card">
            <p>{n.text}</p>
            <small>{new Date(n.createdAt).toLocaleString()}</small>
          </div>
        ))
      )}
    </div>
  );
}

import { useEffect, useState } from "react";

export default function Activity() {
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("activity")) || [];
    setActivity(data);
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>📜 My Activity</h1>

      {activity.length === 0 ? (
        <p>No activity yet.</p>
      ) : (
        activity.map((item, i) => (
          <div key={i} className="card">
            <p>{item.text}</p>
            <small>{item.time}</small>
          </div>
        ))
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Followers() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [followers, setFollowers] = useState([]);

  useEffect(() => {
    const fetchFollowers = async () => {
      const res = await API.get(`/users/followers/${user._id}`);
      setFollowers(res.data);
    };
    fetchFollowers();
  }, []);

  return (
    <div style={{padding:"30px"}}>
      <h1>👥 Your Followers</h1>
      {followers.map(u => (
        <div className="card" key={u._id}>
          <h3>{u.name}</h3>
          <p>{u.email}</p>
        </div>
      ))}
    </div>
  );
}


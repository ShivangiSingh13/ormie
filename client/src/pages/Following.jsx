import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Following() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [following, setFollowing] = useState([]);

  useEffect(() => {
    const fetchFollowing = async () => {
      const res = await API.get(`/users/following/${user._id}`);
      setFollowing(res.data);
    };
    fetchFollowing();
  }, []);

  return (
    <div style={{padding:"30px"}}>
      <h1>➡️ People You Follow</h1>

      {following.map(u => (
        <div className="card" key={u._id}>
          <h3>{u.name}</h3>
          <p>{u.email}</p>
        </div>
      ))}
    </div>
  );
}

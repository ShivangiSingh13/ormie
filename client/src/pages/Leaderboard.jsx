import { useEffect,useState } from "react";
import API from "../api/axios";

export default function Leaderboard(){
  const [users,setUsers] = useState([]);

  useEffect(()=>{
    API.get("/users/leaderboard").then(res=>setUsers(res.data));
  },[]);

  return(
    <div style={{padding:"30px"}}>
      <h1>🏆 Top Users</h1>

      {users.map((u,i)=>(
        <div key={u._id} className="card">
          #{i+1} {u.name}
        </div>
      ))}
    </div>
  );
}


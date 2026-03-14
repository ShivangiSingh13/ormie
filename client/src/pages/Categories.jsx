import { useState } from "react";
import API from "../api/axios";
import ForumCard from "../components/ForumCard";

export default function Categories() {
  const [posts,setPosts] = useState([]);

  const fetchCategory = async (cat) => {
    const res = await API.get(`/categories/${cat}`);
    setPosts(res.data);
  };

  return (
    <div style={{padding:"30px"}}>
      <h1>Browse Categories</h1>
      <div style={{display:"flex",gap:"10px"}}>
        <button onClick={()=>fetchCategory("Programming")}>Programming</button>
        <button onClick={()=>fetchCategory("College")}>College</button>
        <button onClick={()=>fetchCategory("Career")}>Career</button>
        <button onClick={()=>fetchCategory("Projects")}>Projects</button>
        <button onClick={()=>fetchCategory("Help")}>Help</button>
        <button onClick={()=>fetchCategory("Placement")}>Placement</button>
        <button onClick={()=>fetchCategory("Interview")}>Interview</button>
        <button onClick={()=>fetchCategory("Skills")}>Skills</button>
        <button onClick={()=>fetchCategory("Mental Health")}>Mental Health</button>
        <button onClick={()=>fetchCategory("Web Development")}>Web Development</button>
        <button onClick={()=>fetchCategory("Data Science")}>Data Science</button>
        <button onClick={()=>fetchCategory("AI & ML")}>AI & ML</button>
        <button onClick={()=>fetchCategory("Open Source")}>Open Source</button>
        <button onClick={()=>fetchCategory("DSA")}>DSA</button>
        <button onClick={()=>fetchCategory("Hackathons")}>Hackathons</button>
        <button onClick={()=>fetchCategory("Internships")}>Internships</button>
        <button onClick={()=>fetchCategory("Productivity")}>Productivity</button>
        <button onClick={()=>fetchCategory("Mental Health")}>Mental Health</button>
        <button onClick={()=>fetchCategory("Productivity")}>Productivity</button>
        <button onClick={()=>fetchCategory("Time Management")}>Time Management</button>
        <button onClick={()=>fetchCategory("Motivation")}>Motivation</button>
        <button onClick={()=>fetchCategory("Stress Management")}>Stress Management</button>
        <button onClick={()=>fetchCategory("Public Speaking")}>Public Speaking</button>
        <button onClick={()=>fetchCategory("Leadership")}>Leadership</button>
        <button onClick={()=>fetchCategory("Teamwork")}>Teamwork</button>
        <button onClick={()=>fetchCategory("Personal Growth")}>Personal Growth</button>
        <button onClick={()=>fetchCategory("Lifestyle")}>Lifestyle</button>
        <button onClick={()=>fetchCategory("Health & Fitness")}>Health & Fitness</button>
        <button onClick={()=>fetchCategory("Finance & Savings")}>Finance & Savings</button>
      </div>
      <br/>
      {posts.map(post => (
        <ForumCard key={post._id} post={post} fetchForums={()=>{}}/>
      ))}
    </div>
  );
}


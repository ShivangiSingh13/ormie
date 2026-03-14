export default function Help() {
  return (
    <div style={{ padding: "30px", maxWidth:"800px", margin:"auto" }}>
      <h1>❓ Help Center</h1>

      <div className="card">
        <h3>How do I create a post?</h3>
        <p>Go to "Create Post" from the navbar and submit your discussion.</p>
      </div>

      <div className="card">
        <h3>Who can edit or delete posts?</h3>
        <p>Only the post owner or an admin can edit/delete posts.</p>
      </div>

      <div className="card">
        <h3>How do I save posts?</h3>
        <p>Click the ⭐ Save button on any post to bookmark it.</p>
      </div>

      <div className="card">
        <h3>What is the Activity page?</h3>
        <p>It shows actions like voting, saving, reporting and deleting posts.</p>
      </div>

      <div className="card">
        <h3>Dark mode?</h3>
        <p>Use the 🌙 toggle in the navbar to switch themes.</p>
      </div>
    </div>
  );
}

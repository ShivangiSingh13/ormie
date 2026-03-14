import express from "express";
import Post from "../models/Post.js";
import User from "../models/User.js";
const router = express.Router();

/* CREATE POST */
router.post("/", async (req, res) => {
  try {
    const newPost = await Post.create({
      title: req.body.title,
      description: req.body.description,
      imageUrl: req.body.imageUrl,
      linkUrl: req.body.linkUrl,
      authorId: req.body.userId,      
      authorName: req.body.userName
    });

    res.json(newPost);
  } catch (err) {
    res.status(500).json(err);
  }
});



// ✅ GET ALL POSTS (from MongoDB)
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json(err);
  }
});


/* UPDATE POST */
router.put("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    // 🔒 Permission check
    if (
      post.authorId !== req.body.userId &&
      req.body.role !== "admin"
    ) {
      return res.status(403).json("You cannot edit this post");
    }

    await Post.findByIdAndUpdate(req.params.id, req.body);
    res.json("Post updated");
  } catch (err) {
    res.status(500).json(err);
  }
});

/* DELETE POST */
router.delete("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (
      post.authorId !== req.body.userId &&
      req.body.role !== "admin"
    ) {
      return res.status(403).json("You cannot delete this post");
    }

    await Post.findByIdAndDelete(req.params.id);
    res.json("Post deleted");
  } catch (err) {
    res.status(500).json(err);
  }
});

// vote endpoint now keeps track of individual voters so we can
// toggle and prevent duplicate votes.  likes/dislikes are arrays of
// user IDs.  The client is responsible for rendering the lengths.
router.put("/:id/vote", async (req,res)=>{
  const { userId, type } = req.body;
  if (!userId) {
    return res.status(401).json("Not authenticated");
  }

  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json("Post not found");

    const user = await User.findById(userId).select("savedPosts");
    if (!user) return res.status(404).json("User not found");

    if (type === "like") {
      if (post.likes.includes(userId)) {
        // user already liked -> remove like (unlike)
        post.likes.pull(userId);
      } else {
        // add like, remove any existing dislike
        post.dislikes.pull(userId);
        post.likes.addToSet(userId);

        if (!user.savedPosts.includes(req.params.id)) {
          user.savedPosts.push(req.params.id);
        }
      }
    } else if (type === "dislike") {
      if (post.dislikes.includes(userId)) {
        post.dislikes.pull(userId);
      } else {
        post.likes.pull(userId);
        post.dislikes.addToSet(userId);
      }
    }

    await post.save();
    await user.save();
    res.json(post);
  } catch (err) {
    console.error("Voting error", err);
    res.status(500).json(err);
  }
});


router.get("/trending", async (req,res)=>{
  const posts = await Post.find().sort({ likes:-1 }).limit(10);
  res.json(posts);
});

router.get("/search", async (req,res)=>{
  const q = req.query.q;
  const posts = await Post.find({
    title:{ $regex:q, $options:"i" }
  });
  res.json(posts);
});

router.get("/category/:cat", async (req,res)=>{
  const posts = await Post.find({ category: req.params.cat });
  res.json(posts);
});

router.post("/", async (req,res)=>{
  try {
    const post = await Post.create(req.body);
    res.json(post);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* INCREMENT VIEWS */
router.put("/:id/view", async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true });
    if (!post) return res.status(404).json("Post not found");
    res.json({ views: post.views });
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
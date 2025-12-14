const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  createPost,
  likePost,
  commentPost,
  getFeed
} = require("../controllers/postController");

const router = express.Router();

router.post("/", auth, createPost);
router.post("/:id/like", auth, likePost);
router.post("/:id/comment", auth, commentPost);
router.get("/feed", auth, getFeed);

module.exports = router;

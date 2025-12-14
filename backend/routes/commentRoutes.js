const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  addComment,
  getCommentsByPost
} = require("../controllers/commentController");

const router = express.Router();

router.post("/:postId", auth, addComment);
router.get("/:postId", auth, getCommentsByPost);

module.exports = router;

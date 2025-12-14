const express = require("express");
const auth = require("../middleware/authMiddleware");
const { followUser, unfollowUser } = require("../controllers/userController");

const router = express.Router();

router.post("/follow/:id", auth, followUser);
router.post("/unfollow/:id", auth, unfollowUser);

module.exports = router;

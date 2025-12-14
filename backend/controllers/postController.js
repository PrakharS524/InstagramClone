const Post = require("../models/Post");
const Comment = require("../models/Comment");
const User = require("../models/User");

exports.createPost = async (req, res) => {
  const post = await Post.create({
    imageUrl: req.body.imageUrl,
    caption: req.body.caption,
    author: req.user.id
  });
  res.status(201).json(post);
};

exports.likePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post.likes.includes(req.user.id)) {
    post.likes.push(req.user.id);
    await post.save();
  }
  res.json(post);
};

exports.commentPost = async (req, res) => {
  const comment = await Comment.create({
    user: req.user.id,
    post: req.params.id,
    text: req.body.text
  });
  const post = await Post.findById(req.params.id);
  post.comments.push(comment._id);
  await post.save();
  res.json(comment);
};

exports.getFeed = async (req, res) => {
  const user = await User.findById(req.user.id);
  const posts = await Post.find({ author: { $in: user.following } })
    .populate("author", "username")
    .populate("comments")
    .sort({ createdAt: -1 });
  res.json(posts);
};

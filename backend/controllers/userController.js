const User = require("../models/User");

exports.followUser = async (req, res) => {
  const target = await User.findById(req.params.id);
  const user = await User.findById(req.user.id);

  if (!user.following.includes(target._id)) {
    user.following.push(target._id);
    target.followers.push(user._id);
    await user.save();
    await target.save();
  }
  res.json({ message: "Followed" });
};

exports.unfollowUser = async (req, res) => {
  const target = await User.findById(req.params.id);
  const user = await User.findById(req.user.id);

  user.following.pull(target._id);
  target.followers.pull(user._id);
  await user.save();
  await target.save();

  res.json({ message: "Unfollowed" });
};

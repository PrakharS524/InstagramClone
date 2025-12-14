import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import PostCard from "../../Components/ProfileComponents/PostCard";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/posts/feed").then((res) => setPosts(res.data));
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-6 space-y-6">
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
};

export default Feed;

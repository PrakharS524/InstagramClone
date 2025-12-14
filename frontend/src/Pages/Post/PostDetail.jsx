import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../utils/api";

const PostDetail = () => {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  useEffect(() => {
    api.get(`/posts/${postId}`).then((res) => setPost(res.data));
  }, [postId]);

  const addComment = async () => {
    await api.post(`/posts/${postId}/comment`, { text: comment });
    setComment("");
  };

  if (!post) return null;

  return (
    <div className="max-w-xl mx-auto mt-6">
      <img src={post.imageUrl} alt="" />
      <p className="mt-2">{post.caption}</p>

      <div className="mt-4">
        {post.comments.map((c) => (
          <p key={c._id}>
            <b>{c.user.username}</b> {c.text}
          </p>
        ))}
      </div>

      <input
        className="border p-2 w-full mt-2"
        placeholder="Add a comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button onClick={addComment} className="text-blue-500 mt-1">
        Post
      </button>
    </div>
  );
};

export default PostDetail;

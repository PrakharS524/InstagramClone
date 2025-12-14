import React, { useState } from "react";
import api from "../../utils/api";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const navigate = useNavigate();

  const handleCreate = async () => {
    try {
      await api.post("/posts", { imageUrl, caption });
      navigate("/");
    } catch {
      alert("Post creation failed");
    }
  };

  return (
    <div className="flex justify-center mt-10">
      <div className="w-96 space-y-4">
        <input
          className="border p-2 w-full"
          placeholder="Image URL"
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <textarea
          className="border p-2 w-full"
          placeholder="Caption"
          onChange={(e) => setCaption(e.target.value)}
        />
        <button
          onClick={handleCreate}
          className="bg-blue-500 text-white w-full py-2"
        >
          Create Post
        </button>
      </div>
    </div>
  );
};

export default CreatePost;

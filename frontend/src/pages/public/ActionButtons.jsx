// src/components/public/ActionButtons.jsx
import React, { useState } from "react";
import { FaHeart, FaShareAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ActionButtons = () => {
  const [isLiked, setIsLiked] = useState(false);
  const navigate = useNavigate();

  const handleLikeClick = () => {
    setIsLiked(!isLiked);
    navigate("/favorites"); // ✅ chuyển hướng đến Favorites.jsx
  };

  return (
    <div className="flex items-center space-x-3">
    </div>
  );
};

export default ActionButtons;

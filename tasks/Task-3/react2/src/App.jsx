import React, { useState } from 'react';
function LikeButton() {
  const [likes, setLikes] = useState(0);
  return (
    <div className='d-flex flex-column justify-content-center align-items-center vh-100'>
      <button className='btn btn-outline-danger btn-lg my-3' onClick={() => setLikes(likes + 1)}>Like</button>
      <p className='fw-bolder border border-5 p-3 border-danger rounded-circle'>{likes} {likes === 1 ? "Like ❤" : "Likes 💕"}</p>
    </div>
  );
}
export default LikeButton;
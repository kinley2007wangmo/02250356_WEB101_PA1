import { useState } from "react";

function PostActions({ likes }) {
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    setComments([...comments, newComment]);
    setNewComment("");
  };

  const handleShare = () => {
    alert("Post shared! 📤"); // simple demo
  };

  return (
    <div className="post-actions">
      {/* LIKE BUTTON */}
      <button onClick={() => setLiked(!liked)}>
        {liked ? "❤️ Liked" : "🤍 Like"}
      </button>

      {/* COMMENT BUTTON */}
      <button onClick={() => setShowCommentBox(!showCommentBox)}>
        💬 Comment
      </button>

      {/* SHARE BUTTON */}
      <button onClick={handleShare}>
        📤 Share
      </button>

      {/* LIKE COUNT */}
      <p>{liked ? likes + 1 : likes} likes</p>

      {/* COMMENT SECTION */}
      {showCommentBox && (
        <div className="comment-section">
          <input
            type="text"
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button onClick={handleAddComment}>Post</button>

          {/* DISPLAY COMMENTS */}
          <ul>
            {comments.map((c, index) => (
              <li key={index}>{c}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default PostActions;
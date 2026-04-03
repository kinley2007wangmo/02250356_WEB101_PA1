function PostHeader({ username, profilePic }) {
  return (
    <div className="post-header">
      <img src={profilePic} alt="profile" />
      <span>{username}</span>
    </div>
  );
}

export default PostHeader;
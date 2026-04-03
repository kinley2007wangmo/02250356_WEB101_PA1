function PostImage({ image, video }) {
  return (
    <div className="post-media">
      {video ? (
        <video controls width="100%">
          <source src={video} type="video/mp4" />
        </video>
      ) : (
        <img src={image} alt="post" />
      )}
    </div>
  );
}

export default PostImage;
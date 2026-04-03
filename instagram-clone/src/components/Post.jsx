import PostHeader from "./PostHeader";
import PostImage from "./PostImage";
import PostActions from "./PostActions";
import Comments from "./Comments";

function Post({ data }) {
  return (
    <div className="post">
      <PostHeader 
        username={data.username} 
        profilePic={data.profilePic} 
      />

      <PostImage 
        image={data.image} 
        video={data.video} 
      />

      <PostActions likes={data.likes} />

      <Comments 
        comments={data.comments} 
        caption={data.caption} 
      />
    </div>
  );
}

export default Post;
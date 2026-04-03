import profile1 from "../assets/profile1.jpg";
import profile2 from "../assets/profile2.jpg";
import profile3 from "../assets/profile3.jpg";
import profile4 from "../assets/profile4.jpg";

function Stories() {

  const stories = [
    { id: 1, username: "You", profilePic: profile1 },
    { id: 2, username: "kinley", profilePic: profile2 },
    { id: 3, username: "sangay", profilePic: profile3 },
    { id: 4, username: "dema", profilePic: profile4 }
  ];

  return (
    <div className="stories">
      {stories.map((story) => (
        <div className="story" key={story.id}>
          <img src={story.profilePic} alt="story" />
          <p>{story.username}</p>
        </div>
      ))}
    </div>
  );
}

export default Stories;
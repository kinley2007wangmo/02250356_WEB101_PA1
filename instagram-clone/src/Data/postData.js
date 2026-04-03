import profile1 from "../assets/profile1.jpg";
import profile2 from "../assets/profile2.jpg";
import image1 from "../assets/post1.jpg";
import profile3 from "../assets/profile3.jpg";
import post3 from "../assets/post3.jpg";
import profile4 from "../assets/profile4.jpg";
import post1 from "../assets/post1.mp4";

const posts = [
  {
    id: 1,
    username: "kinley",
    profilePic: profile2,
    image: image1,
    video: null,
    likes: 120,
    caption: "Just a moment",
    comments: [
      { id: 1, text: "Nice post!" },
      { id: 2, text: "Love this!" }
    ]
  },
  {
    id: 2,
    username: "sangay",
    profilePic: profile1,
    image: null,
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    likes: 200,
    caption: "For Fun!",
    comments: [
      { id: 1, text: "Cool video!" }
    ]
  },
  {
    id: 3,
    username: "Dema",
    profilePic: profile3,
    image: post3,
    video: null,
    likes: 150,
    caption: "Just a beautiful day",
    comments: [
      {id: 1, text: "wow"},
      {id: 2, text: "such a beautiful flower"}
    ]
  },
  {
    id: 4,
    username: "Yangchen",
    profilePic: profile4,
    image: null,
    video: post1,
    likes: 250,
    caption: "3 siblings, 3 different attitude",
    comments: [
      { id: 1, text: "Exactly" },
      { id: 2, text: "100% TRUE!" }
    ]
  }

];

export default posts;
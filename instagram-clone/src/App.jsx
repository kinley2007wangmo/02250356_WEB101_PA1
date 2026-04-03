import Navbar from "./components/Navbar";
import Stories from "./components/Stories";
import Post from "./components/Post";
import posts from "./data/postData";
import BottomNav from "./components/BottomNav";

function App() {
  return (
    <div>
      <Navbar />
      <Stories />
      <BottomNav />

      {posts.map((p) => (
        <Post key={p.id} data={p} />
      ))}
    </div>
  );
}

export default App;
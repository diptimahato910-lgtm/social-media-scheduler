import { useEffect, useState } from "react";
import Header from "./components/Header";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import "./styles/app.css";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(savedPosts);
  }, []);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  function addPost(newPost) {
    setPosts([...posts, newPost]);
  }

  return (
    <>
      <Header />
      <div className="container">
        <PostForm onAddPost={addPost} />
        <PostList posts={posts} />
      </div>
    </>
  );
}

export default App;

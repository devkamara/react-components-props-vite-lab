import { useState } from "react";
import blogData from "../data/blog";
import Header from "./Header";
import About from "./About";
import ArticleList from "./ArticleList";
import Article from "./Article";

function App() {
  const [post, setPost] = useState(null);

  return (
    <div className="App">
      <Header />
      <About image={blogData.image} about={blogData.about} />
      
      {post ? (
        <Article
          title={post.title}
          preview={post.preview}
          date={post.date}
        />
      ) : (
        <ArticleList posts={blogData.posts}
          onSetPost={setPost}
        />
      )}

    </div>
  );
}

export default App;

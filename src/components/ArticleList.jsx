import React from "react";
import blogData from "../data/blog";

function ArticleList({ posts }) {
    const Article = posts.map((post) => (
        <article key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.preview}</p>
        </article>
    ));

    return (
        <main>
            {Article}
        </main>
    );
}

export default ArticleList;
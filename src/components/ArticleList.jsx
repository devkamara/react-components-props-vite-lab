import Article from "./Article";

function ArticleList({ posts, onSetPost }) {
    const articles = posts.map((post) => (
        <div key={post.id} onClick={() => onSetPost?.(post)}>
            <Article
                title={post.title}
                preview={post.preview}
                date={post.date}
            />
        </div>
    ));

    return (
        <main>
            {articles}
        </main>
    );
}

export default ArticleList;
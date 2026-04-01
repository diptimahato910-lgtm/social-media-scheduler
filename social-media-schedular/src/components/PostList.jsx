function PostList({ posts }) {
  return (
    <div className="card">
      <h2>Scheduled Posts</h2>

      {posts.length === 0 ? (
        <p className="empty-text">No posts scheduled yet</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className={`post-card ${post.platform.toLowerCase()}`}>
            <h4>{post.platform}</h4>

            {post.image && <img src={post.image} className="post-image" />}

            <p>{post.content}</p>
            <span>📅 {new Date(post.date).toLocaleString()}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default PostList;

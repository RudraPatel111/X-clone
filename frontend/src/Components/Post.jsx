function Post({ post }) {
  return (
    <article className="post">
      <div className="avatar">{post.name[0]}</div>
      <div className="post-body">
        <div className="post-header">
          <span className="user-name">{post.name}</span>
          <span className="user-handle">@{post.handle}</span>
        </div>
        <p className="post-text">{post.text}</p>
      </div>
    </article>
  );
}

export default Post;
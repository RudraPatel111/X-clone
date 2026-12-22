const navItems = ['Home', 'Explore', 'Notifications', 'Grok', 'Bookmarks', 'Profile'];

function LeftSidebar() {
  return (
    <nav className="sidebar">
      <h2 className="logo">X</h2>
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item} className="nav-item">{item}</li>
        ))}
      </ul>
      <button className="post-btn">Post</button>
      <div className="user-pill">
        <div className="avatar">Y</div>
        <div>
          <div className="user-name">Your Name</div>
          <div className="user-handle">@yourhandle</div>
        </div>
      </div>
    </nav>
  );
}

export default LeftSidebar;
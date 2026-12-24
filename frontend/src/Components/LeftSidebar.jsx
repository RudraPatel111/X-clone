const navItems = ['Home', 'Explore', 'Notifications', 'Grok', 'Bookmarks', 'Profile'];

function LeftSidebar({ user, onLogout, page, onNavigate, onCompose }) {
  return (
    <nav className="sidebar">
      <h2 className="logo">X</h2>
      <ul className="nav-list">
        {navItems.map((item) => (
          <li
            key={item}
            className={page === item ? 'nav-item active' : 'nav-item'}
            onClick={() => onNavigate(item)}
          >
            {item}
          </li>
        ))}
      </ul>
      <button className="post-btn" onClick={onCompose}>Post</button>
      <div className="user-pill" onClick={onLogout} title="Click to log out">
        <div className="avatar">{user.name[0].toUpperCase()}</div>
        <div>
          <div className="user-name">{user.name}</div>
          <div className="user-handle">@{user.handle}</div>
        </div>
      </div>
    </nav>
  );
}

export default LeftSidebar;
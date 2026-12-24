import Avatar from './Avatar';

const icons = {
  Home: (
    <>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </>
  ),
  Explore: (
    <>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </>
  ),
  Notifications: (
    <>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </>
  ),
  Grok: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <line x1="8" y1="16" x2="16" y2="8" />
    </>
  ),
  Bookmarks: <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />,
  Profile: (
    <>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
};

const navItems = ['Home', 'Explore', 'Notifications', 'Grok', 'Bookmarks', 'Profile'];

function Icon({ name, active }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2.6 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      {icons[name]}
    </svg>
  );
}

function LeftSidebar({ user, onLogout, page, onNavigate, onCompose }) {
  return (
    <nav className="sidebar">
      <h2 className="logo">X</h2>
      <ul className="nav-list">
        {navItems.map((item) => (
          <li
            key={item}
            className={page === item ? 'nav-item active' : 'nav-item'}
            style={{ display: 'flex', alignItems: 'center', gap: 16 }}
            onClick={() => onNavigate(item)}
          >
            <Icon name={item} active={page === item} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <button className="post-btn" onClick={onCompose}>Post</button>
      <div className="user-pill" onClick={onLogout} title="Click to log out">
        <Avatar name={user.name} handle={user.handle} />
        <div>
          <div className="user-name">{user.name}</div>
          <div className="user-handle">@{user.handle}</div>
        </div>
      </div>
    </nav>
  );
}

export default LeftSidebar;
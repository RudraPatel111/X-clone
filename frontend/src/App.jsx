import { useState } from 'react';
import './App.css';
import LeftSidebar from './components/LeftSidebar';
import Feed from './components/Feed';
import RightSidebar from './components/RightSidebar';
import Login from './components/Login';
import Bookmarks from './components/Bookmarks';
import Profile from './components/Profile';
import Thread from './components/Thread';
import Notifications from './components/Notifications';
import Explore from './components/Explore';
import Onboarding from './components/Onboarding';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [page, setPage] = useState('Home');
  const [profileHandle, setProfileHandle] = useState('');
  const [threadId, setThreadId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  function handleLogin(u) {
    localStorage.setItem('user', JSON.stringify(u));
    localStorage.setItem('handle', u.handle);
    setUser(u);
  }

  function handleLogout() {
    localStorage.removeItem('user');
    localStorage.removeItem('handle');
    setUser(null);
    setPage('Home');
  }

  function openProfile(handle) {
    setProfileHandle(handle);
    setPage('Profile');
  }

  function openThread(id) {
    setThreadId(id);
    setPage('Thread');
  }

  function openSearch(term) {
    setSearchQuery(term);
    setPage('Explore');
  }

  function navigate(item) {
    if (item === 'Profile') setProfileHandle(user.handle);
    if (item === 'Explore') setSearchQuery('');
    setPage(item);
  }

  if (!user) return <Login onLogin={handleLogin} />;
  if (!user.onboarded) return <Onboarding user={user} onDone={handleLogin} />;

  return (
    <div className="layout">
      <aside className="left">
        <LeftSidebar user={user} onLogout={handleLogout} page={page} onNavigate={navigate} />
      </aside>
      <main className="center">
        {page === 'Home' && <Feed user={user} onOpenProfile={openProfile} onOpenThread={openThread} />}
        {page === 'Bookmarks' && <Bookmarks user={user} onOpenProfile={openProfile} onOpenThread={openThread} />}
        {page === 'Profile' && (
          <Profile handle={profileHandle} user={user} onOpenProfile={openProfile} onOpenThread={openThread} />
        )}
        {page === 'Thread' && (
          <Thread postId={threadId} user={user} onOpenProfile={openProfile} onOpenThread={openThread} onBack={() => setPage('Home')} />
        )}
        {page === 'Notifications' && <Notifications onOpenProfile={openProfile} onOpenThread={openThread} />}
        {page === 'Explore' && (
          <Explore user={user} initialQuery={searchQuery} onOpenProfile={openProfile} onOpenThread={openThread} />
        )}
        {page === 'Grok' && <h2 className="feed-title">Grok (coming soon)</h2>}
      </main>
      <aside className="right"><RightSidebar onSearch={openSearch} /></aside>
    </div>
  );
}

export default App;
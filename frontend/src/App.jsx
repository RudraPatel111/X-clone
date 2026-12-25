import { useState } from 'react';
import './App.css';
import LeftSidebar from './components/LeftSidebar';
import Feed from './components/Feed';
import RightSidebar from './components/RightSidebar';
import Login from './components/Login';
import Onboarding from './components/Onboarding';
import Bookmarks from './components/Bookmarks';
import Profile from './components/Profile';
import Thread from './components/Thread';
import Notifications from './components/Notifications';
import Explore from './components/Explore';
import Composer from './components/Composer';
import { AppContext } from './AppContext';
import { request } from './api';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [page, setPage] = useState('Home');
  const [profileHandle, setProfileHandle] = useState('');
  const [threadId, setThreadId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeError, setComposeError] = useState('');
  const [feedKey, setFeedKey] = useState(0);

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

  function closeCompose() {
    setComposeOpen(false);
    setComposeError('');
  }

  async function submitModalPost(text) {
    try {
      await request('/posts', { method: 'POST', body: JSON.stringify({ text }) });
      closeCompose();
      setPage('Home');
      setFeedKey(feedKey + 1);
    } catch (e) {
      setComposeError(e.message);
    }
  }

  if (!user) return <Login onLogin={handleLogin} />;
  if (!user.onboarded) return <Onboarding user={user} onDone={handleLogin} />;

  return (
    <AppContext.Provider value={{ openSearch, openProfile }}>
      <div className="layout">
        <aside className="left">
          <LeftSidebar
            user={user}
            onLogout={handleLogout}
            page={page}
            onNavigate={navigate}
            onCompose={() => setComposeOpen(true)}
          />
        </aside>
        <main className="center">
          {composeOpen && (
            <>
              <div className="modal-backdrop" onClick={closeCompose} />
              <div className="modal-anchor">
                <div className="modal-box">
                  <button className="back-btn" onClick={closeCompose}>✕</button>
                  <Composer onPost={submitModalPost} />
                  {composeError && <p className="error">{composeError}</p>}
                </div>
              </div>
            </>
          )}
          {page === 'Home' && (
            <Feed key={feedKey} user={user} onOpenProfile={openProfile} onOpenThread={openThread} />
          )}
          {page === 'Bookmarks' && <Bookmarks user={user} onOpenProfile={openProfile} onOpenThread={openThread} />}
          {page === 'Profile' && (
          <Profile handle={profileHandle} user={user} onOpenProfile={openProfile} onOpenThread={openThread} onProfileUpdate={handleLogin} />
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
    </AppContext.Provider>
  );
}

export default App;
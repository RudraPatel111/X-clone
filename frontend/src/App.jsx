import './App.css';
import LeftSidebar from './Components/LeftSidebar';

function App() {
  return (
    <div className="layout">
      <aside className="left"><LeftSidebar /></aside>
      <main className="feed">Feed</main>
      <aside className="right">Right sidebar</aside>
    </div>
  );
}

export default App;

import './App.css';
import LeftSidebar from './Components/LeftSidebar';
import Feed from './Components/Feed';

function App() {
  return (
    <div className="layout">
      <aside className="left"><LeftSidebar /></aside>
      <main className="center"><Feed /></main>
      <aside className="right">Right sidebar</aside>
    </div>
  );
}

export default App;

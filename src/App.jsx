import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreatePlayer from './pages/CreatePlayer';
import Roster from './pages/Roster';
import PlayerDetail from './pages/PlayerDetail';
import EditPlayer from './pages/EditPlayer';
import NavBar from './components/NavBar';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePlayer />} />
          <Route path="/roster" element={<Roster />} />
          <Route path="/player/:id" element={<PlayerDetail />} />
          <Route path="/player/:id/edit" element={<EditPlayer />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
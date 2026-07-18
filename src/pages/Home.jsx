import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <h1>⚽ Squad Builder</h1>
      <p>Build your football club's roster — add players, set their positions, and manage your squad.</p>
      <div className="home-actions">
        <Link to="/create" className="btn-primary">+ Add a Player</Link>
        <Link to="/roster" className="btn-secondary">View Roster</Link>
      </div>
    </div>
  );
}

export default Home;
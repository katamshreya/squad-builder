import { Link } from 'react-router-dom';
import './NavBar.css';

function NavBar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-title">⚽ Squad Builder</Link>
      <div className="navbar-links">
        <Link to="/create">Create Player</Link>
        <Link to="/roster">Roster</Link>
      </div>
    </nav>
  );
}

export default NavBar;
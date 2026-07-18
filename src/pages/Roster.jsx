import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import './Roster.css';

function Roster() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPlayers();
  }, []);

  async function fetchPlayers() {
    setLoading(true);
    const { data, error: fetchError } = await supabase
      .from('players')
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      setError('Failed to load roster.');
    } else {
      setPlayers(data);
    }
    setLoading(false);
  }

  if (loading) return <div className="status">Loading roster...</div>;
  if (error) return <div className="status error">{error}</div>;

  return (
    <div className="roster">
      <h2>Squad Roster</h2>
      {players.length === 0 && (
        <p>No players yet. <Link to="/create">Add your first player</Link>.</p>
      )}
      <div className="roster-grid">
        {players.map((p) => (
          <Link to={`/player/${p.id}`} className="roster-card-link" key={p.id}>
            <div className="roster-card">
              <div className="roster-card-header">
                <h3>{p.name}</h3>
                <span className="jersey-number">#{p.jersey_number ?? '--'}</span>
              </div>
              <p className="position-badge">{p.position}</p>
              <p>Foot: {p.preferred_foot}</p>
              <p>Rating: {p.skill_rating}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Roster;
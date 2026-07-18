import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import './PlayerDetail.css';

function PlayerDetail() {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPlayer();
  }, [id]);

  async function fetchPlayer() {
    setLoading(true);
    const { data, error: fetchError } = await supabase
      .from('players')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError) {
      setError('Player not found.');
    } else {
      setPlayer(data);
    }
    setLoading(false);
  }

  if (loading) return <div className="status">Loading player...</div>;
  if (error) return <div className="status error">{error}</div>;

  return (
    <div className="player-detail">
      <Link to="/roster" className="back-link">← Back to Roster</Link>
      <h2>{player.name}</h2>
      <span className="jersey-number-large">#{player.jersey_number ?? '--'}</span>

      <div className="detail-grid">
        <div className="detail-card">
          <h3>Position</h3>
          <p>{player.position}</p>
        </div>
        <div className="detail-card">
          <h3>Preferred Foot</h3>
          <p>{player.preferred_foot}</p>
        </div>
        <div className="detail-card">
          <h3>Skill Rating</h3>
          <p>{player.skill_rating}</p>
        </div>
        <div className="detail-card">
          <h3>Joined Squad</h3>
          <p>{new Date(player.created_at).toLocaleDateString()}</p>
        </div>
      </div>

      <Link to={`/player/${player.id}/edit`} className="btn-primary edit-link">
        Edit Player
      </Link>
    </div>
  );
}

export default PlayerDetail;
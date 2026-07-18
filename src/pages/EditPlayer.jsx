import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import './PlayerForm.css';

const POSITIONS = ['GK', 'DEF', 'MID', 'FWD'];
const FEET = ['Left', 'Right', 'Both'];
const RATINGS = ['Bronze', 'Silver', 'Gold', 'Elite'];

function EditPlayer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [preferredFoot, setPreferredFoot] = useState('');
  const [skillRating, setSkillRating] = useState('');
  const [jerseyNumber, setJerseyNumber] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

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
      setError('Failed to load player.');
    } else {
      setName(data.name);
      setPosition(data.position);
      setPreferredFoot(data.preferred_foot);
      setSkillRating(data.skill_rating);
      setJerseyNumber(data.jersey_number ?? '');
    }
    setLoading(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !position || !preferredFoot || !skillRating) {
      setError('Please fill in name and select all attributes.');
      return;
    }
    setSaving(true);
    setError(null);

    const { error: updateError } = await supabase
      .from('players')
      .update({
        name,
        position,
        preferred_foot: preferredFoot,
        skill_rating: skillRating,
        jersey_number: jerseyNumber ? parseInt(jerseyNumber, 10) : null,
      })
      .eq('id', id);

    setSaving(false);

    if (updateError) {
      setError('Failed to update player: ' + updateError.message);
      return;
    }

    navigate(`/player/${id}`);
  }

  async function handleDelete() {
    const confirmed = window.confirm(`Remove ${name} from the squad?`);
    if (!confirmed) return;

    const { error: deleteError } = await supabase.from('players').delete().eq('id', id);

    if (deleteError) {
      setError('Failed to delete player: ' + deleteError.message);
      return;
    }

    navigate('/roster');
  }

  if (loading) return <div className="status">Loading player...</div>;

  return (
    <div className="player-form">
      <h2>Edit {name}</h2>
      {error && <p className="form-error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <label>
          Jersey Number
          <input
            type="number"
            value={jerseyNumber}
            onChange={(e) => setJerseyNumber(e.target.value)}
          />
        </label>

        <div className="attribute-group">
          <p>Position</p>
          <div className="button-row">
            {POSITIONS.map((p) => (
              <button
                type="button"
                key={p}
                className={position === p ? 'selected' : ''}
                onClick={() => setPosition(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="attribute-group">
          <p>Preferred Foot</p>
          <div className="button-row">
            {FEET.map((f) => (
              <button
                type="button"
                key={f}
                className={preferredFoot === f ? 'selected' : ''}
                onClick={() => setPreferredFoot(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="attribute-group">
          <p>Skill Rating</p>
          <div className="button-row">
            {RATINGS.map((r) => (
              <button
                type="button"
                key={r}
                className={skillRating === r ? 'selected' : ''}
                onClick={() => setSkillRating(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>

      <button onClick={handleDelete} className="btn-danger" style={{ marginTop: '1rem', width: '100%' }}>
        Delete Player
      </button>
    </div>
  );
}

export default EditPlayer;
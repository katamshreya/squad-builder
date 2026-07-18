import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import './PlayerForm.css';

const POSITIONS = ['GK', 'DEF', 'MID', 'FWD'];
const FEET = ['Left', 'Right', 'Both'];
const RATINGS = ['Bronze', 'Silver', 'Gold', 'Elite'];

function CreatePlayer() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [preferredFoot, setPreferredFoot] = useState('');
  const [skillRating, setSkillRating] = useState('');
  const [jerseyNumber, setJerseyNumber] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !position || !preferredFoot || !skillRating) {
      setError('Please fill in name and select all attributes.');
      return;
    }
    setSubmitting(true);
    setError(null);

    const { error: insertError } = await supabase.from('players').insert([
      {
        name,
        position,
        preferred_foot: preferredFoot,
        skill_rating: skillRating,
        jersey_number: jerseyNumber ? parseInt(jerseyNumber, 10) : null,
      },
    ]);

    setSubmitting(false);

    if (insertError) {
      setError('Failed to create player: ' + insertError.message);
      return;
    }

    navigate('/roster');
  }

  return (
    <div className="player-form">
      <h2>Add a New Player</h2>
      {error && <p className="form-error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex Rivera"
          />
        </label>

        <label>
          Jersey Number
          <input
            type="number"
            value={jerseyNumber}
            onChange={(e) => setJerseyNumber(e.target.value)}
            placeholder="e.g. 10"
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

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Player'}
        </button>
      </form>
    </div>
  );
}

export default CreatePlayer;
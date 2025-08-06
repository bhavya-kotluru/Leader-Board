import React, { useState } from 'react';

function Leaderboard() {
  const [players, setPlayers] = useState([
    { id: 1, name: 'Bhavya', score: 90 },
    { id: 2, name: 'Sai', score: 85 },
  ]);

  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const [editId, setEditId] = useState(null);

  const handleAddOrUpdate = () => {
    if (!name || !score) return alert('Please enter name and score');

    if (editId !== null) {
      setPlayers(players.map(p =>
        p.id === editId ? { id: editId, name, score: parseInt(score) } : p
      ));
      setEditId(null);
    } else {
      const newPlayer = {
        id: Date.now(),
        name,
        score: parseInt(score),
      };
      setPlayers([...players, newPlayer]);
    }

    setName('');
    setScore('');
  };

  const handleEdit = (player) => {
    setName(player.name);
    setScore(player.score);
    setEditId(player.id);
  };

  const handleDelete = (id) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  return (
    <div className="leaderboard-container">
      <h2>Leaderboard</h2>
      <div className="form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Score"
          value={score}
          onChange={e => setScore(e.target.value)}
        />
        <button onClick={handleAddOrUpdate}>
          {editId !== null ? 'Update' : 'Add'}
        </button>
      </div>

      <ul className="player-list">
        {[...players]
          .sort((a, b) => b.score - a.score)
          .map(player => (
            <li key={player.id} className="player-item">
              <span>{player.name} - {player.score}</span>
              <div>
                <button className="edit" onClick={() => handleEdit(player)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(player.id)}>Delete</button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default Leaderboard;
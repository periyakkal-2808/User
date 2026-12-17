import React from 'react'
import  { useState } from 'react';
import  "./RGPDashboard.css";

function RGPDashboard() {
  const [character, setCharacter] = useState({
    name: "Hero",
    stats: {
      health: 100,
      mana: 50,
    },
  });
  const { name, stats } = character;
  const { health, mana } = stats;
  const handleNameChange = (e) => {
    setCharacter({
      ...character,
      name: e.target.value,
      stats: { ...character.stats },
    });
  };
  const takeDamage = () => {
    setCharacter({
      ...character,
      stats: {
        ...character.stats,
        health: character.stats.health - 15,
      },
    });
  };
  return (
    <div className="dashboard">
      <h2>{name}</h2>
       <div className="status-bar">
        <p
          style={{
            color: health < 20 ? "red" : "green",
            fontWeight: "bold",
          }}
        >
          Health: {health}
        </p>
        <p>Mana: {mana}</p>
      </div>
      <input
        type="text"
        value={name}
        onChange={handleNameChange}
        placeholder="Rename character"
      />
      <button onClick={takeDamage}>Take Damage</button>
    </div>
  );
}

export default RGPDashboard;
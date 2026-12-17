import React from 'react'
import  { useState } from 'react'
import "./SmartClimateController.css";
function SmartClimateController() {
  const [climate, setClimate] = useState({
    roomName: "Living Room",
    temp: 24,
    isEcoMode: true
  });
  const { roomName, temp, isEcoMode } = climate;
  const handleTempChange = (e) => {
    setClimate({
      ...climate,   
      temp: Number(e.target.value)
    });
  };
  const toggleEcoMode = () => {
    setClimate({
      ...climate,
      isEcoMode: !isEcoMode
    });
  };
  const getStatus = () => {
    if (temp < 18) return "Cold ❄️";
    if (temp <= 26) return "Warm 🌤️";
    return "Hot 🔥";
  };

  return (
    <div className="container">
      <h2>{roomName}</h2>
      <h3>{temp}°C</h3>
      <span className="status">{getStatus()}</span>
      {temp > 30 && (
        <p className="warning">Warning: High Temp!!</p>
      )}

      <div className="controls">
        <input
          type="range"
          min="10"
          max="40"
          value={temp}
          onChange={handleTempChange}
        />

        <button onClick={toggleEcoMode}>
          Eco Mode: {isEcoMode ? "ON 🌱" : "OFF"}
        </button>
      </div>
    </div>
  );
}

export default SmartClimateController;
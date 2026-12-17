import React from 'react'
import  { useState } from 'react'
import './UserProfile.css';

function UserProfile() {
  const [profile, setProfile] = useState({
    name: "Periyakkal S",
    email: "speriyakkal2808@gmail.com",
    settings: { theme: "light", isPublic: true }
  });
  const { name, email, settings } = profile;
  const { theme, isPublic } = settings;
  const handleNameChange = (e) => {
    setProfile({
      ...profile,
      name: e.target.value
    });
  };
  const switchTheme = () => {
    setProfile({
      ...profile,
      settings: {
        ...settings,
        theme: theme === "light" ? "dark" : "light"
      }
    });
  };

  return (
    <div className={theme === "dark" ? "container dark" : "container"}>
      <div className="card">
        <h1>Welcome, {name}!</h1>
        <p>Email: {email}</p>

        {isPublic && <span className="badge">Public Profile</span>}

        <input
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Enter new name"
        />

        <button onClick={switchTheme}>Switch Theme</button>
      </div>
    </div>
  );
}

export default UserProfile;
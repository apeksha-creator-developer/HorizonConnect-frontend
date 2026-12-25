import React, { useState } from "react";
import "../styles/Settings.css";

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="settings-page">
      <h2 className="page-title">Settings</h2>

      <div className="settings-card">
        <h3>Profile</h3>
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <button className="save-btn">Save</button>
      </div>

      <div className="settings-card">
        <h3>Notifications</h3>
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
          />
          Enable notifications
        </label>
      </div>

      <div className="settings-card">
        <h3>Appearance</h3>
        <label>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          Dark mode
        </label>
      </div>
    </div>
  );
};

export default Settings;

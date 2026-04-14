import React from 'react';
import '../styles/Settings.css';

const Settings = () => {
  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <div className="settings-sections">
        <div className="settings-section">
          <h2>General Settings</h2>
          <div className="setting-item">
            <label>Platform Name</label>
            <input type="text" placeholder="Mayank Kitchen" />
          </div>
          <div className="setting-item">
            <label>Support Email</label>
            <input type="email" placeholder="support@mayank.com" />
          </div>
          <div className="setting-item">
            <label>Support Phone</label>
            <input type="tel" placeholder="+1 (555) 000-0000" />
          </div>
        </div>

        <div className="settings-section">
          <h2>Delivery Settings</h2>
          <div className="setting-item">
            <label>Default Delivery Fee</label>
            <input type="number" placeholder="2" />
          </div>
          <div className="setting-item">
            <label>Delivery Time (in minutes)</label>
            <input type="number" placeholder="30" />
          </div>
        </div>

        <div className="settings-actions">
          <button className="save-btn">Save Changes</button>
          <button className="reset-btn">Reset to Default</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

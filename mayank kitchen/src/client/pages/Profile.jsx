import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FoodContext } from '../../context/FoodContext';
import '../styles/Profile.css';

const Profile = () => {
  const { currentUser, logoutUser } = useContext(FoodContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  if (!currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-page">
      <h1>My Profile</h1>
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar">👤</div>
        </div>
        
        <div className="profile-info">
          <div className="info-group">
            <label>Name</label>
            <p>{currentUser.name}</p>
          </div>
          
          <div className="info-group">
            <label>Email</label>
            <p>{currentUser.email}</p>
          </div>
          
          <div className="info-group">
            <label>Phone</label>
            <p>{currentUser.phone || 'Not provided'}</p>
          </div>
          
          <div className="info-group">
            <label>Address</label>
            <p>{currentUser.address || 'Not provided'}</p>
          </div>

          <div className="profile-actions">
            <button className="edit-btn">Edit Profile</button>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

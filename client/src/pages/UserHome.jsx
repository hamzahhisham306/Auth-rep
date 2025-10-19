import { useSelector, useDispatch } from 'react-redux';
import { Heart, Star, Bookmark, Award } from 'lucide-react';
import { addNotification } from '../lib/slices/notificationSlice';
import { toast } from 'react-toastify';
import './Dashboard.css';

const UserHome = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const userStats = [
    { icon: Heart, label: 'Favorites', value: '42', color: '#e91e63' },
    { icon: Star, label: 'Points', value: '1,567', color: '#ffc107' },
    { icon: Bookmark, label: 'Saved Items', value: '28', color: '#2196f3' },
    { icon: Award, label: 'Achievements', value: '15', color: '#9c27b0' }
  ];

  const handleTestNotification = () => {
    dispatch(addNotification('This is a test notification from User Home'));
    toast.success('Test notification sent!');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.name}!</h1>
          <p>Here's what's happening with your account today</p>
        </div>
        <button className="action-btn" onClick={handleTestNotification}>
          Send Test Notification
        </button>
      </div>

      <div className="stats-grid">
        {userStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ background: `${stat.color}20`, color: stat.color }}>
                <Icon size={24} />
              </div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <h2 className="stat-value">{stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-content">
        <div className="content-card">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">⭐</div>
              <div className="activity-details">
                <p className="activity-title">You earned 50 points</p>
                <p className="activity-time">2 hours ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">📚</div>
              <div className="activity-details">
                <p className="activity-title">New content available</p>
                <p className="activity-time">5 hours ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">🎯</div>
              <div className="activity-details">
                <p className="activity-title">Achievement unlocked</p>
                <p className="activity-time">Yesterday</p>
              </div>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h3>Recommendations</h3>
          <div className="recommendations">
            <div className="recommendation-item">
              <div className="recommendation-image">🎨</div>
              <div className="recommendation-details">
                <h4>Design Course</h4>
                <p>Learn modern design principles</p>
              </div>
            </div>
            <div className="recommendation-item">
              <div className="recommendation-image">💻</div>
              <div className="recommendation-details">
                <h4>Coding Tutorial</h4>
                <p>Master React development</p>
              </div>
            </div>
            <div className="recommendation-item">
              <div className="recommendation-image">📱</div>
              <div className="recommendation-details">
                <h4>Mobile App Development</h4>
                <p>Build your first mobile app</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserHome;
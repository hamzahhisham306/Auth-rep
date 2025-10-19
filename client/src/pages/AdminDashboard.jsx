import { useSelector, useDispatch } from 'react-redux';
import { Users, Activity, TrendingUp, Settings } from 'lucide-react';
import { addNotification } from '../lib/slices/notificationSlice';
import { toast } from 'react-toastify';
import './Dashboard.css';

const AdminDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const stats = [
    { icon: Users, label: 'Total Users', value: '1,234', color: '#646cff' },
    { icon: Activity, label: 'Active Sessions', value: '567', color: '#61dafb' },
    { icon: TrendingUp, label: 'Revenue', value: '$45,678', color: '#4caf50' },
    { icon: Settings, label: 'System Health', value: '98%', color: '#ff9800' }
  ];

  const handleTestNotification = () => {
    dispatch(addNotification('This is a test notification from Admin Dashboard'));
    toast.info('Test notification sent!');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user?.name}!</p>
        </div>
        <button className="action-btn" onClick={handleTestNotification}>
          Send Test Notification
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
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
              <div className="activity-icon">👤</div>
              <div className="activity-details">
                <p className="activity-title">New user registered</p>
                <p className="activity-time">5 minutes ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">📊</div>
              <div className="activity-details">
                <p className="activity-title">Report generated</p>
                <p className="activity-time">15 minutes ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">⚙️</div>
              <div className="activity-details">
                <p className="activity-title">System settings updated</p>
                <p className="activity-time">1 hour ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h3>Quick Actions</h3>
          <div className="quick-actions">
            <button className="quick-action-btn">Add User</button>
            <button className="quick-action-btn">Generate Report</button>
            <button className="quick-action-btn">System Settings</button>
            <button className="quick-action-btn">View Analytics</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
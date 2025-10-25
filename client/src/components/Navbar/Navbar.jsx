import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { Bell, LogOut, Home, Moon, Sun } from 'lucide-react';
import { logoutUser } from '../../lib/slices/authSlice';
import { getSocket } from '../../lib/socket';
import { markAsRead, markAllAsRead, addNotification, setNotifications } from '../../lib/slices/notificationSlice';
import { useTheme } from '../../hooks/useTheme';
import { toast } from 'react-toastify';
import './Navbar.css';

const Navbar = () => {
    const [showNotifications, setShowNotifications] = useState(false);
    const notificationRef = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isConnected } = useSelector(state => state.socket);
    const { theme, toggleTheme } = useTheme();

    const { user, role } = useSelector((state) => state.auth);
    const { notifications, unreadCount } = useSelector((state) => state.notifications);
    
    useEffect(() => {
        const socket = getSocket();
        if (!socket) return;
        
        const handleNotification = (notification) => {
            dispatch(addNotification(notification.message || notification.title));
            toast.info(notification.title || 'New notification received');
        };      
        const handleFetachedNotifications = (fetchedNotifications) => {
            dispatch(setNotifications(fetchedNotifications?.data));
        }
            
        if (isConnected) {
            socket.on('receive-notification', handleNotification);
            socket.emit('fetch-notifications', { userRole: role, userId: user?.id });
            socket.on('notifications-list', handleFetachedNotifications);
        }

        return () => {
            if (socket) {
                socket.off('receive-notification', handleNotification);
            }
        };
    }, [dispatch, isConnected, role, user?.id]);
    
    const handleLogout = async () => {
        try {
            await dispatch(logoutUser()).unwrap();
            toast.success('Logged out successfully');
            navigate('/login', { replace: true });
        } catch (error) {
            console.log("Logout error:", error);
            toast.error('Logout failed');
        }
    };

    const handleNotificationClick = (notification) => {
        if (!notification.read) {
            dispatch(markAsRead(notification.id));
        }
    };

    const handleMarkAllAsRead = () => {
        dispatch(markAllAsRead());
        toast.info('All notifications marked as read');
    };

    const getHomeLink = () => {
        return role === 'admin' ? '/admin/dashboard' : '/user/home';
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <Link to={getHomeLink()} className="navbar-logo">
                        MyApp
                    </Link>
                </div>

                <div className="navbar-actions">
                    <Link to={getHomeLink()} className="navbar-btn">
                        <Home size={20} />
                    </Link>

                    <button 
                        className="navbar-btn theme-toggle-btn" 
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <div className="notification-wrapper" ref={notificationRef}>
                        <button
                            className="navbar-btn notification-btn"
                            onClick={() => setShowNotifications(!showNotifications)}
                        >
                            <Bell size={20} />
                            {unreadCount > 0 && (
                                <span className="notification-badge">{unreadCount}</span>
                            )}
                        </button>

                        {showNotifications && (
                            <div className="notification-dropdown">
                                <div className="notification-header">
                                    <h3>Notifications</h3>
                                    {unreadCount > 0 && (
                                        <button
                                            className="mark-all-read-btn"
                                            onClick={handleMarkAllAsRead}
                                        >
                                            Mark all as read
                                        </button>
                                    )}
                                </div>

                                <div className="notification-list">
                                    {notifications.length === 0 ? (
                                        <div className="no-notifications">No notifications</div>
                                    ) : (
                                        notifications.map((notification) => (
                                            <div
                                                key={notification.id}
                                                className={`notification-item ${!notification.read ? 'unread' : ''}`}
                                                onClick={() => handleNotificationClick(notification)}
                                            >
                                                <div className="notification-content">
                                                    <p>{notification.message}</p>
                                                    <span className="notification-time">
                                                        {new Date(notification.timestamp).toLocaleString()}
                                                    </span>
                                                </div>
                                                {!notification.read && <div className="unread-indicator" />}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="user-info">
                        <span className="user-name">{user?.userName || 'User'}</span>
                        <span className="user-role">{role}</span>
                    </div>

                    <button className="navbar-btn logout-btn" onClick={handleLogout}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
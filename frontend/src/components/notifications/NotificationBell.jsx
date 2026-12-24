import { useState, useEffect, useRef, useContext } from 'react';
import API from '../../services/api';
import AuthContext from '../../context/AuthContext';
import NotificationDropdown from './NotificationDropdown';

function NotificationBell() {

    const { user, loading: authLoading } = useContext(AuthContext);

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showNotifications, setShowNotifications] = useState(false);

    const notificationRef = useRef(null);

    // Fetch notifications and refresh every 30 seconds
    useEffect(() => {
        if (authLoading || user?.role !== 'seeker') return;

        let isActive = true;

        const fetchNotifications = async () => {
            try {
                const response = await API.get('/applications/notifications');
                if (isActive) {
                    setNotifications(response.data.notifications || []);
                }
            } catch (err) {
                console.log(
                    err.response?.data?.message || 'Failed to fetch notifications'
                );
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        fetchNotifications();

        const interval = setInterval(fetchNotifications, 30000);

        return () => {
            isActive = false;
            clearInterval(interval);
        };
    }, [user, authLoading]);

    // Toggle notification dropdown
    const handleNotificationClick = () => {
        setShowNotifications(prev => !prev);
    };

    // Mark notification as read
    const handleMarkAsRead = async (notificationId) => {
        try {
            await API.put(`/applications/notifications/${notificationId}/read`);

            setNotifications(prev =>
                prev.map(notification =>
                    notification._id === notificationId ? { ...notification, isRead: true } : notification
                )
            );
        } catch (err) {
            console.log(
                err.response?.data?.message || 'Failed to mark as read'
            );
        }
    };

    // Calculate unread notification count
    const unreadCount = notifications.filter(
        notification => !notification.isRead
    ).length;

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                notificationRef.current && !notificationRef.current.contains(event.target)
            ) {
                setShowNotifications(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };

    }, []);

    // Show bell only for seekers
    if (authLoading || user?.role !== 'seeker') {
        return null;
    };

    return (
        <div className='relative' ref={notificationRef}>

            {/* Notification bell button */}
            <button
                onClick={handleNotificationClick}
                className='relative text-xl text-white'
                aria-label='Notifications'
                aria-expanded={showNotifications}
            >
                🔔
                {unreadCount > 0 && (
                    <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5'>
                        {unreadCount}
                    </span>
                )}
            </button>

            {/* Notification dropdown component */}
            {showNotifications && (
                <NotificationDropdown
                    notifications={notifications}
                    loading={loading}
                    onMarkAsRead={handleMarkAsRead}
                />
            )}
        </div>
    );
};

export default NotificationBell;
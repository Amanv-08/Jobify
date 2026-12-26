function NotificationItem({ notification, onMarkAsRead }) {

    // Format notification date safely
    const notificationDate = new Date(notification.createdAt);

    const formattedDate = !isNaN(notificationDate.getTime())
        ? notificationDate.toLocaleString()
        : 'Date unavailable';

    return (
        <div
            className={`p-3 rounded-lg ${notification.isRead ? 'bg-slate-700' : 'bg-slate-600'
                }`}
        >

            {/* Notification message */}
            <p className='text-white text-sm'>
                {notification.message}
            </p>

            {/* Mark notification as read */}
            {!notification.isRead && (
                <button
                    type='button'
                    onClick={() => onMarkAsRead(notification._id)}
                    className='text-blue-400 text-xs mt-2 hover:text-blue-300'
                >
                    Mark as read
                </button>
            )}

            {/* Notification date */}
            <p className='text-slate-400 text-xs mt-2'>
                {formattedDate}
            </p>

        </div>
    );
}

export default NotificationItem;
function NotificationItem({ notification, onMarkAsRead }) {

    return (
        <div
            className={`p-3 rounded-lg ${notification.isRead ? 'bg-slate-700' : 'bg-slate-600' }`}
        >

            <p className='text-white text-sm'>
                {notification.message}
            </p>

            {!notification.isRead && (
                <button
                    onClick={() => onMarkAsRead(notification._id)}
                    className='text-blue-400 text-xs mt-2 hover:text-blue-300'
                >
                    Mark as read
                </button>
            )}

            <p className='text-slate-400 text-xs mt-2'>
                {new Date(notification.createdAt).toLocaleString()}
            </p>

        </div>
    );
};

export default NotificationItem;
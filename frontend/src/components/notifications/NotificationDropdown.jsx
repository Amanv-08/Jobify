import NotificationItem from './NotificationItem';

function NotificationDropdown({ notifications, loading, onMarkAsRead }) {
    return (
        <div className='absolute right-0 mt-3 w-[min(20rem,calc(100vw-2rem))] bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-4 z-50'>

            {/* Dropdown heading */}
            <h3 className='text-white font-semibold mb-4'>
                Notifications
            </h3>

            {/* Loading, empty and notification states */}
            {loading ? (
                <p className='text-slate-400 text-sm'>
                    Loading notifications...
                </p>
            ) : notifications.length === 0 ? (
                <p className='text-slate-400 text-sm'>
                    No notifications yet.
                </p>
            ) : (
                <div className='space-y-3 max-h-80 overflow-y-auto'>

                    {notifications.map((notification) => (
                        <NotificationItem
                            key={notification._id}
                            notification={notification}
                            onMarkAsRead={onMarkAsRead}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default NotificationDropdown;
function ProfileInfo({ user }) {

    return (
        // Left side: User profile information
        <div className='bg-slate-800 p-6 rounded-xl'>

            {/* User avatar and basic details */}
            <div className='text-center mb-6'>

                <div className='w-20 h-20 mx-auto rounded-full bg-blue-600 flex items-center justify-center text-3xl font-bold text-white mb-4'>
                    {user?.name?.charAt(0)?.toUpperCase() || '?'}
                </div>

                <h2 className='text-xl font-bold text-white'>
                    {user.name}
                </h2>

                <p className='text-slate-400 text-sm'>
                    {user.email}
                </p>

                <span className='inline-block mt-3 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm capitalize'>
                    {user.role}
                </span>

            </div>

            {/* Additional user information */}
            <div className='space-y-4'>

                <div>
                    <p className='text-slate-400 text-sm'>Account Type</p>
                    <p className='text-white capitalize'>{user.role}</p>
                </div>

                <div>
                    <p className='text-slate-400 text-sm'>Phone</p>
                    <p className='text-white'>{user.phone || 'Not added'}</p>
                </div>

                <div>
                    <p className='text-slate-400 text-sm'>Location</p>
                    <p className='text-white'>{user.location || 'Not added'}</p>
                </div>

                {/* User skills */}
                <div>
                    <p className='text-slate-400 text-sm mb-2'>Skills</p>

                    <div className='flex flex-wrap gap-2'>
                        {user.skills?.length > 0 ? (
                            user.skills.map((skill, index) => (
                                <span
                                    key={`${skill}-${index}`}
                                    className='px-3 py-1 rounded-full bg-slate-700 text-slate-200 text-sm'
                                >
                                    {skill}
                                </span>
                            ))
                        ) : (
                            <p className='text-slate-500 text-sm'>
                                No skills added
                            </p>
                        )}
                    </div>
                </div>

            </div>

        </div>
    );
};

export default ProfileInfo;
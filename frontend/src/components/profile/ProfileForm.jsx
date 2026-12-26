function ProfileForm({ name, setName, phone, setPhone, location, setLocation, skills, setSkills, onSubmit, loading }) {

    return (
        <div className='bg-slate-800 p-6 rounded-xl'>

            <h2 className='text-xl font-bold text-white mb-6'>
                Edit Personal Details
            </h2>

            <form onSubmit={onSubmit} className='space-y-5'>

                {/* Name field */}
                <div>
                    <label className='block text-white text-sm mb-2'>
                        Full Name
                    </label>

                    <input
                        type='text'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        maxLength={100}
                        className='w-full p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-blue-500'
                        placeholder='Enter your name'
                    />
                </div>

                {/* Phone field */}
                <div>
                    <label className='block text-white text-sm mb-2'>
                        Phone
                    </label>

                    <input
                        type='tel'
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        maxLength={15}
                        className='w-full p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-blue-500'
                        placeholder='Enter your phone number'
                    />
                </div>

                {/* Location field */}
                <div>
                    <label className='block text-white text-sm mb-2'>
                        Location
                    </label>

                    <input
                        type='text'
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className='w-full p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-blue-500'
                        placeholder='Enter your location'
                    />
                </div>

                {/* Skills field */}
                <div>
                    <label className='block text-white text-sm mb-2'>
                        Skills
                    </label>

                    <input
                        type='text'
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        className='w-full p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-blue-500'
                        placeholder='React, Node.js, MongoDB'
                    />

                    <p className='text-slate-400 text-xs mt-2'>
                        Separate multiple skills with commas.
                    </p>
                </div>

                {/* Submit button */}
                <button
                    type='submit'
                    disabled={loading}
                    className='w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg'
                >
                    {loading ? 'Updating...' : 'Update Profile'}
                </button>

            </form>

        </div>
    );
};
export default ProfileForm;
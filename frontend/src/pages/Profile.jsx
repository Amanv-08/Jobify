import { useContext, useState, useEffect } from 'react';
import AuthContext from '../context/AuthContext.jsx';
import API from '../services/api';

function Profile() {

    const { user, setUser } = useContext(AuthContext);
    const [name, setName] = useState(user.name || '');
    const [phone, setPhone] = useState(user.phone || '');
    const [location, setLocation] = useState(user.location || '');
    const [skills, setSkills] = useState(user.skills?.join(', ') || '');
    const [resume, setResume] = useState(null);

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    console.log('Current User:', user);

    useEffect(() => {

        const getProfile = async () => {
            try {
                const response = await API.get('/users/profile');

                setUser(response.data.user);

                setName(response.data.user.name || '');
                setPhone(response.data.user.phone || '');
                setLocation(response.data.user.location || '');
                setSkills(response.data.user.skills?.join(', ') || '');

            } catch (err) {
                console.log(err.response?.data?.message || 'Profile fetch failed');
            }
        };

        getProfile();

    }, [setUser]);

    const handleUpdate = async (evt) => {

        evt.preventDefault();

        setLoading(true);

        try {
            const updateData = {
                name,
                phone,
                location,
                skills: skills.split(',').map(skill => skill.trim()).filter(Boolean),
            };

            setMessage('');
            setError('');

            const response = await API.put('/users/profile', updateData);

            setUser(response.data.user);
            setMessage('Profile updated successfully!');
            console.log(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Profile update failed');
        }
    };

    const handleResumeUpload = async () => {

        if (!resume) {
            return console.log('Please select a resume first');
        }

        try {

            const formData = new FormData();

            formData.append('resume', resume);

            const response = await API.put('/users/resume', formData);

            console.log(response.data);

        } catch (err) {
            console.log(
                err.response?.data?.message || 'Resume upload failed'
            );
        }
    };

    return (
        <div className='min-h-screen bg-slate-950 px-4 py-12 text-white'>

            <div className='mx-auto max-w-5xl'>

                {/* Page heading */}
                <div className='mb-8'>
                    <h1 className='text-3xl font-bold'>My Profile</h1>
                    <p className='mt-2 text-slate-400'>
                        Manage your personal information and skills.
                    </p>
                </div>

                {message && (
                    <p className='rounded-lg bg-green-500/10 p-3 mb-4 text-green-400'>
                        {message}
                    </p>
                )}

                {error && (
                    <p className='rounded-lg bg-red-500/10 p-3 text-red-400'>
                        {error}
                    </p>
                )}

                {/* Main profile card */}
                <div className='grid overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 md:grid-cols-[0.8fr_1.2fr]'>

                    {/* Left section */}
                    <div className='border-b border-slate-800 p-8 md:border-b-0 md:border-r'>

                        <div className='mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-3xl font-bold'>
                            {user.name?.charAt(0).toUpperCase()}
                        </div>

                        <h2 className='text-2xl font-semibold'>
                            {user.name}
                        </h2>

                        <p className='mt-2 text-sm text-slate-400'>
                            {user.email}
                        </p>

                        <span className='mt-5 inline-block rounded-full bg-blue-500/10 px-4 py-2 text-sm font-medium capitalize text-blue-400'>
                            {user.role}
                        </span>

                        <div className='mt-8 border-t border-slate-800 pt-6'>
                            <p className='text-sm text-slate-400'>Account type</p>
                            <p className='mt-1 font-medium capitalize'>{user.role}</p>
                        </div>

                        {/* Phone */}
                        <div className='mt-6'>
                            <p className='text-sm text-slate-400'>Phone</p>
                            <p className='mt-1 font-medium'>
                                {user.phone || 'Not added'}
                            </p>
                        </div>

                        {/* Location */}
                        <div className='mt-5'>
                            <p className='text-sm text-slate-400'>Location</p>
                            <p className='mt-1 font-medium'>
                                {user.location || 'Not added'}
                            </p>
                        </div>

                        {/* Skills */}
                        <div className='mt-5'>
                            <p className='text-sm text-slate-400'>Skills</p>

                            <div className='mt-2 flex flex-wrap gap-2'>
                                {user.skills?.length > 0 ? (
                                    user.skills.map((skill, index) => (
                                        <span
                                            key={index}
                                            className='rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400'
                                        >
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <p className='text-sm text-slate-500'>No skills added</p>
                                )}
                            </div>
                        </div>

                    </div>

                    {/* Right section */}
                    <div className='p-8'>

                        <h2 className='mb-6 text-xl font-semibold'>
                            Edit Personal Details
                        </h2>

                        <form
                            onSubmit={handleUpdate}
                            className='space-y-5'>

                            <div>
                                <label className='mb-2 block text-sm text-slate-300'>
                                    Full Name
                                </label>
                                <input
                                    type='text'
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                />
                            </div>

                            <div>
                                <label className='mb-2 block text-sm text-slate-300'>
                                    Phone Number
                                </label>
                                <input
                                    type='text'
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                />
                            </div>

                            <div>
                                <label className='mb-2 block text-sm text-slate-300'>
                                    Location
                                </label>
                                <input
                                    type='text'
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                />
                            </div>

                            <div>
                                <label className='mb-2 block text-sm text-slate-300'>
                                    Skills
                                </label>
                                <input
                                    type='text'
                                    value={skills}
                                    onChange={(e) => setSkills(e.target.value)}
                                    placeholder='React, Node.js, MongoDB'
                                    className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                />
                                <p className='mt-2 text-xs text-slate-500'>
                                    Separate skills with commas.
                                </p>
                            </div>

                            <div>
                                <label className='mb-2 block text-sm text-slate-300'>
                                    Upload Resume (PDF)
                                </label>

                                <input type='file'
                                    accept='.pdf'
                                    onChange={(evt) => setResume(evt.target.files[0])}
                                    className='w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white'
                                />
                            </div>

                            <button
                                type='button'
                                onClick={handleResumeUpload}
                                className='mt-3 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700'
                            >
                                Upload Resume
                            </button>

                            <button
                                type='submit'
                                disabled={loading}
                                className='w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700'
                            >
                                Update Profile
                            </button>
                        </form>
                    </div>

                </div>

            </div>

        </div>

    );

};

export default Profile;
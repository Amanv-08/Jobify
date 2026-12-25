import { useContext, useState, useEffect } from 'react';
import AuthContext from '../context/AuthContext.jsx';
import API from '../services/api';

import ProfileInfo from '../components/profile/ProfileInfo';
import ProfileForm from '../components/profile/ProfileForm';
import ResumeUpload from '../components/profile/ResumeUpload';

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
        <div className='min-h-screen bg-slate-950 px-4 py-10'>

            <div className='max-w-5xl mx-auto'>

                <h1 className='text-3xl font-bold text-white mb-8'>
                    My Profile
                </h1>

                {message && (
                    <p className='bg-green-500/20 text-green-400 p-3 rounded-lg mb-5'>
                        {message}
                    </p>
                )}

                {error && (
                    <p className='bg-red-500/20 text-red-400 p-3 rounded-lg mb-5'>
                        {error}
                    </p>
                )}

                <div className='grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-6'>

                    {/* Left side: Profile information */}
                    <ProfileInfo user={user} />

                    {/* Right side: Edit profile and resume */}
                    <div className='space-y-6'>

                        <ProfileForm
                            name={name}
                            setName={setName}
                            phone={phone}
                            setPhone={setPhone}
                            location={location}
                            setLocation={setLocation}
                            skills={skills}
                            setSkills={setSkills}
                            onSubmit={handleUpdate}
                            loading={loading}
                        />

                        <ResumeUpload
                            resume={resume}
                            setResume={setResume}
                            onUpload={handleResumeUpload}
                        />

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Profile;
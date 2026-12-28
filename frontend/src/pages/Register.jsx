
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api.js';
import AuthContext from '../context/AuthContext.jsx';

import AuthHeader from '../components/auth/AuthHeader';
import RegisterForm from '../components/auth/RegisterForm';

function Register() {

    // Form states
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('seeker');

    // Loading and error states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { setUser } = useContext(AuthContext);

    const navigate = useNavigate();

    // Handle registration API request
    const handleRegister = async (evt) => {
        evt.preventDefault();

        try {
            setLoading(true);
            setError('');

            const response = await API.post('/auth/register', {
                name,
                email,
                password,
                role,
            });

            setUser(response.data.user);

            navigate('/', { replace: true });

        } catch (err) {
            setError(
                err.response?.data?.message || 'User registration failed'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-white'>

            {/* Register Card */}
            <div className='w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl'>

                <AuthHeader
                    title='Create Account'
                    description='Join Jobify and find your next opportunity'
                />

                {/* Error Message */}
                {error && (
                    <div className='mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400'>
                        {error}
                    </div>
                )}

                <RegisterForm
                    name={name}
                    setName={setName}
                    email={email}
                    setEmail={setEmail}
                    password={password}
                    setPassword={setPassword}
                    role={role}
                    setRole={setRole}
                    onSubmit={handleRegister}
                    loading={loading}
                />

            </div>
        </div>
    );
};

export default Register;
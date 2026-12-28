
import { useState, useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import API from '../services/api.js';
import AuthContext from '../context/AuthContext.jsx';

import AuthHeader from '../components/auth/AuthHeader.jsx';
import LoginForm from '../components/auth/LoginForm.jsx';

function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const { user, loading: authLoading, setUser } = useContext(AuthContext);

    // Handle login API request
    const handleLogin = async (evt) => {
        evt.preventDefault();

        try {
            setLoading(true);
            setError('');

            const response = await API.post('/auth/login', {
                email,
                password,
            });

            setUser(response.data.user);

            navigate('/', { replace: true });

        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    // Redirect already logged-in users to Home
    if (!authLoading && user) {
        return <Navigate to='/' replace />;
    }
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">

            {/* Login Card */}
            <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">

                {/* Reusable Header */}
                <AuthHeader
                    title="Welcome Back!"
                    subtitle="Login to continue your job search"
                />

                {/* Error Message */}
                {error && (
                    <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        {error}
                    </div>
                )}

                {/* Reusable Login Form */}
                <LoginForm
                    email={email}
                    setEmail={setEmail}
                    password={password}
                    setPassword={setPassword}
                    onSubmit={handleLogin}
                    loading={loading}
                />

            </div>
        </div>
    );
};

export default Login;
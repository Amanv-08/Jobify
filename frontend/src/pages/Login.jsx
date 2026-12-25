
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api.js';
import AuthContext from '../context/AuthContext.jsx';

import AuthHeader from '../components/auth/AuthHeader.jsx';
import LoginForm from '../components/auth/LoginForm.jsx';

function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const { setUser } = useContext(AuthContext);

    // Handle login API request
    const handleLogin = async (evt) => {
        evt.preventDefault();

        try {
            const response = await API.post('/auth/login', {
                email,
                password,
            });

            setUser(response.data.user);

            navigate('/');

        } catch (err) {
            console.log(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">

            {/* Login Card */}
            <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">

                {/* Reusable Header */}
                <AuthHeader
                    title="Welcome Back!"
                    subtitle="Login to continue your job search"
                />

                {/* Reusable Login Form */}
                <LoginForm
                    email={email}
                    setEmail={setEmail}
                    password={password}
                    setPassword={setPassword}
                    onSubmit={handleLogin}
                />

            </div>
        </div>
    );
};

export default Login;
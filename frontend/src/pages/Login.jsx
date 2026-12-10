
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import API from '../services/api.js';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext.jsx';


function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const { setUser } = useContext(AuthContext);

    const handleLogin = async (evt) => {
        evt.preventDefault();
        console.log('Login function called');

        try {
            const response = await API.post('/auth/login', {
                email,
                password,
            });

            console.log(response.data);

            setUser(response.data.user);

            navigate('/');

        } catch (err) {
            console.log(err.response?.data?.message || 'login failed');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">

            {/* Login Card */}
            <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">

                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-blue-400">
                        Jobify
                    </h1>

                    <h2 className="mt-4 text-2xl font-semibold">
                        Welcome Back!
                    </h2>

                    <p className="mt-2 text-sm text-slate-400">
                        Login to continue your job search
                    </p>
                </div>

                {/* Login Form */}
                <form
                    onSubmit={handleLogin}
                    className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(evt) => setEmail(evt.target.value)}
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(evt) => setPassword(evt.target.value)}
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-700"
                    >
                        Login
                    </button>

                </form>

                <p className="mt-6 text-center text-sm text-slate-400">
                    Don't have an account?{' '}
                    <Link
                        to="/register"
                        className="font-semibold text-blue-400 hover:text-blue-300"
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Login;
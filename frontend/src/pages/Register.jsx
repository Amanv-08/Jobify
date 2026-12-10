
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api.js'
import { useContext } from 'react';
import AuthContext from '../context/AuthContext.jsx';

function Register() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('seeker');

    const {setUser} = useContext(AuthContext);

    const navigate = useNavigate()

    const handleRegister = async (evt) => {
        evt.preventDefault();
        try {
            const response = await API.post('/auth/register', {
                name,
                email,
                password,
                role,
            });

            console.log(response.data);

            setUser(response.data.user)

            navigate('/');

        } catch (err) {
            console.log(err.response?.data?.message || 'user registration failed');
        }
    };

    return (
        <div className='flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-white'>

            {/* Register Card */}
            <div className='w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl'>

                {/* Heading */}
                <div className='mb-8 text-center'>
                    <h1 className='text-3xl font-bold text-blue-400'>
                        Jobify
                    </h1>

                    <h2 className='mt-4 text-2xl font-semibold'>
                        Create Account
                    </h2>

                    <p className='mt-2 text-sm text-slate-400'>
                        Join Jobify and find your next opportunity
                    </p>
                </div>

                {/* Register Form */}
                <form
                    onSubmit={handleRegister}
                    className='space-y-5'>

                    {/* Name */}
                    <div>
                        <label className='mb-2 block text-sm text-slate-300'>
                            Full Name
                        </label>
                        <input
                            type='text'
                            placeholder='Enter your name'
                            value={name}
                            onChange={(evt) => { setName(evt.target.value) }}
                            required
                            className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className='mb-2 block text-sm text-slate-300'>
                            Email Address
                        </label>
                        <input
                            type='email'
                            placeholder='Enter your email'
                            value={email}
                            onChange={(evt) => { setEmail(evt.target.value) }}
                            required
                            className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className='mb-2 block text-sm text-slate-300'>
                            Password
                        </label>
                        <input
                            type='password'
                            placeholder='Create a password'
                            value={password}
                            onChange={(evt) => { setPassword(evt.target.value) }}
                            required
                            className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
                        />
                    </div>

                    {/* Role */}
                    <div>
                        <label className='mb-2 block text-sm text-slate-300'>
                            Register As
                        </label>
                        <select
                            value={role}
                            onChange={(evt) => { setRole(evt.target.value) }}
                            className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
                            defaultValue='seeker'
                        >
                            <option value='seeker'>Job Seeker</option>
                            <option value='recruiter'>Recruiter</option>
                        </select>
                    </div>

                    {/* Submit Button */}
                    <button
                        type='submit'
                        className='w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-700'
                    >
                        Create Account
                    </button>

                </form>

                {/* Login Link */}
                <p className='mt-6 text-center text-sm text-slate-400'>
                    Already have an account?{' '}
                    <Link
                        to='/login'
                        className='font-semibold text-blue-400 hover:text-blue-300'
                    >
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Register;
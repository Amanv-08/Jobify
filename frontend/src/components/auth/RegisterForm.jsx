
import { Link } from 'react-router-dom';

function RegisterForm({ name, setName, email, setEmail, password, setPassword, role, setRole, onSubmit, loading = false }) {

    return (
        <>

            {/* Register Form */}
            <form onSubmit={onSubmit} className='space-y-5'>

                {/* Name */}
                <div>
                    <label className='mb-2 block text-sm text-slate-300'>
                        Full Name
                    </label>

                    <input
                        type='text'
                        placeholder='Enter your name'
                        value={name}
                        onChange={(evt) => setName(evt.target.value)}
                        required
                        disabled={loading}
                        maxLength={100}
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
                        onChange={(evt) => setEmail(evt.target.value)}
                        required
                        disabled={loading}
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
                        onChange={(evt) => setPassword(evt.target.value)}
                        required
                        disabled={loading}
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
                        onChange={(evt) => setRole(evt.target.value)}
                        disabled={loading}
                        className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
                    >
                        <option value='seeker'>Job Seeker</option>
                        <option value='recruiter'>Recruiter</option>
                    </select>
                </div>

                {/* Submit Button */}
                <button
                    type='submit'
                    disabled={loading}
                    className='w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60'
                >
                    {loading ? 'Creating Account...' : 'Create Account'}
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

        </>
    );
};

export default RegisterForm;
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';
import NotificationBell from './notifications/NotificationBell';


function Navbar() {

    const { user, loading, logout } = useContext(AuthContext);

    if (loading) {
        return <p>Loading...</p>;
    }

    return (
        <nav className='bg-slate-900 border-b border-slate-800 px-6 py-4'>

            <div className='max-w-7xl mx-auto flex items-center justify-between'>

                {/* Logo */}
                <Link to='/' className='text-2xl font-bold text-blue-500'>
                    Jobify
                </Link>

                {/* Navigation Links */}
                <div  className='flex items-center gap-6'>

                    {user ? (
                        <>
                            <Link to='/' className='text-slate-300 hover:text-white'>
                                Home
                            </Link>

                            <Link to='/jobs' className='text-slate-300 hover:text-white'>
                                Find Jobs
                            </Link>

                            {user.role === 'seeker' && (
                                <Link to='/my-applications' className='text-slate-300 hover:text-white'>
                                    My Applications
                                </Link>
                            )}

                            {user.role === 'recruiter' && (
                                <>
                                    <Link to='/create-job' className='text-slate-300 hover:text-white'>
                                        Post a Job
                                    </Link>

                                    <Link to='/recruiter/dashboard' className='text-slate-300 hover:text-white'>
                                        Dashboard
                                    </Link>
                                </>
                            )}

                            <Link to='/profile' className='text-slate-300 hover:text-white'>
                                Profile
                            </Link>

                            <span className='text-white'>
                                Hi, {user.name}
                            </span>

                            {user.role === 'seeker' && (
                                <NotificationBell />
                            )}

                            <button
                                onClick={logout}
                                className='bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg'
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to='/jobs' className='text-slate-300 hover:text-white'>
                                Find Jobs
                            </Link>

                            <Link to='/login' className='text-slate-300 hover:text-white'>
                                Login
                            </Link>

                            <Link
                                to='/register'
                                className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg'
                            >
                                Register
                            </Link>
                        </>
                    )}

                </div>

            </div>

        </nav>
    );
}

export default Navbar;

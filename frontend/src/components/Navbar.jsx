
import { useContext, useState } from 'react';
import AuthContext from '../context/AuthContext';
import { Link, NavLink } from 'react-router-dom';
import NotificationBell from './notifications/NotificationBell';

function Navbar() {

    const { user, loading, logout } = useContext(AuthContext);

    const [menuOpen, setMenuOpen] = useState(false);
    const [logoutError, setLogoutError] = useState('');

    // Handle logout request
    const handleLogout = async () => {
        try {
            setLogoutError('');

            await logout();

            setMenuOpen(false);

        } catch (err) {
            setLogoutError(
                err.response?.data?.message || 'Failed to logout. Please try again.'
            );
        }
    };

    if (loading) {
        return (
            <nav className='relative bg-slate-900 border-b border-slate-800 px-6 py-4'>
                <div className='max-w-7xl mx-auto flex items-center justify-between'>
                    <span className='text-2xl font-bold'>
                        <span className='text-white'>Job</span>
                        <span className='text-blue-500'>ify</span>
                    </span>

                    <div className='w-20 h-5 bg-slate-700 rounded animate-pulse'></div>
                </div>
            </nav>
        );
    }

    return (
        <nav className='relative bg-slate-900 border-b border-slate-800 px-6 py-4'>

            <div className='max-w-7xl mx-auto flex items-center justify-between'>

                {/* Logo */}
                <Link
                    to='/'
                    className='text-2xl font-bold'
                    onClick={() => setMenuOpen(false)}
                >
                    <span className='text-white'>Job</span>
                    <span className='text-blue-500'>ify</span>
                </Link>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    className='md:hidden text-white text-2xl'
                >
                    {menuOpen ? '×' : '☰'}
                </button>

                {/* Navigation Links */}
                <div
                    className={`
                        ${menuOpen ? 'flex' : 'hidden'}
                        md:flex flex-col md:flex-row items-start md:items-center
                        gap-6 absolute md:static top-full left-0 w-full md:w-auto
                        bg-slate-900 md:bg-transparent p-6 md:p-0
                        border-b md:border-0 border-slate-800 z-50
                    `}
                >

                    {/* Logout Error */}
                    {logoutError && (
                        <p className='text-sm text-red-400'>
                            {logoutError}
                        </p>
                    )}

                    {user ? (
                        <>
                            <NavLink
                                to='/'
                                end
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `transition-colors ${isActive
                                        ? 'text-blue-500 font-semibold'
                                        : 'text-slate-300 hover:text-white'
                                    }`
                                }
                            >
                                Home
                            </NavLink>

                            <NavLink
                                to='/jobs'
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `transition-colors ${isActive
                                        ? 'text-blue-500 font-semibold'
                                        : 'text-slate-300 hover:text-white'
                                    }`
                                }
                            >
                                Find Jobs
                            </NavLink>

                            {user.role === 'seeker' && (
                                <>
                                    <NavLink
                                        to='/my-applications'
                                        onClick={() => setMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `transition-colors ${isActive
                                                ? 'text-blue-500 font-semibold'
                                                : 'text-slate-300 hover:text-white'
                                            }`
                                        }
                                    >
                                        My Applications
                                    </NavLink>

                                    <NavLink
                                        to='/saved-jobs'
                                        onClick={() => setMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `transition-colors ${isActive
                                                ? 'text-blue-500 font-semibold'
                                                : 'text-slate-300 hover:text-white'
                                            }`
                                        }
                                    >
                                        Saved Jobs
                                    </NavLink>
                                </>
                            )}

                            {user.role === 'recruiter' && (
                                <>
                                    <NavLink
                                        to='/create-job'
                                        onClick={() => setMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `transition-colors ${isActive
                                                ? 'text-blue-500 font-semibold'
                                                : 'text-slate-300 hover:text-white'
                                            }`
                                        }
                                    >
                                        Post a Job
                                    </NavLink>

                                    <NavLink
                                        to='/recruiter/dashboard'
                                        onClick={() => setMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `transition-colors ${isActive
                                                ? 'text-blue-500 font-semibold'
                                                : 'text-slate-300 hover:text-white'
                                            }`
                                        }
                                    >
                                        Dashboard
                                    </NavLink>
                                </>
                            )}

                            <NavLink
                                to='/profile'
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `transition-colors ${isActive
                                        ? 'text-blue-500 font-semibold'
                                        : 'text-slate-300 hover:text-white'
                                    }`
                                }
                            >
                                Profile
                            </NavLink>

                            <span className='text-white'>
                                Hi, {user.name}
                            </span>

                            {user.role === 'seeker' && (
                                <NotificationBell />
                            )}

                            <button
                                onClick={handleLogout}
                                className='bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg'
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to='/jobs'
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `transition-colors ${isActive
                                        ? 'text-blue-500 font-semibold'
                                        : 'text-slate-300 hover:text-white'
                                    }`
                                }
                            >
                                Find Jobs
                            </NavLink>

                            <NavLink
                                to='/login'
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `transition-colors ${isActive
                                        ? 'text-blue-500 font-semibold'
                                        : 'text-slate-300 hover:text-white'
                                    }`
                                }
                            >
                                Login
                            </NavLink>

                            <Link
                                to='/register'
                                className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg'
                                onClick={() => setMenuOpen(false)}
                            >
                                Register
                            </Link>
                        </>
                    )}

                </div>

            </div>

        </nav>
    );
};

export default Navbar;

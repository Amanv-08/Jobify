
import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext.jsx';

function ProtectedRoute({ children, allowedRoles }) {

    const { user, loading } = useContext(AuthContext);

    // Show loading while checking authentication
    if (loading) {
        return (
            <div className='min-h-screen bg-slate-950 flex justify-center items-center'>

                <div className='flex items-center gap-3 text-blue-400'>

                    <div className='w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin'></div>

                    <span className='font-medium'>
                        Checking authentication...
                    </span>

                </div>

            </div>
        );
    }

    // Redirect unauthenticated users to login
    if (!user) {
        return <Navigate to='/login' replace />;
    }

    // Check user role
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to='/' replace />;
    }

    // Allow authenticated users
    return children;
};

export default ProtectedRoute;
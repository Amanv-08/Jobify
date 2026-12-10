import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext.jsx';

function ProtectedRoute({ children }) {

    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <p>loading</p>
    };

    if (!user) {
        return <Navigate to='/login' replace />
    };

    /* Allow authenticated users */
    return children;
};

export default ProtectedRoute;
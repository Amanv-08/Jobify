import { createContext, useEffect, useState } from 'react';
import API from '../services/api';


/* Create authentication context */
const AuthContext = createContext();

/* Provider component */
export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Get currently logged-in user
    useEffect(() => {

        let isActive = true;

        const getCurrentUser = async () => {
            try {
                const response = await API.get('/auth/me');

                if (isActive) {
                    setUser(response.data.user);
                }

            } catch {
                if (isActive) {
                    setUser(null);
                }

            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        getCurrentUser();

        // Cleanup when component unmounts
        return () => {
            isActive = false;
        };

    }, []);

    // Logout user
    const logout = async () => {

        try {
            await API.post('/auth/logout');

            setUser(null);

        } catch (err) {

            console.error(
                err.response?.data?.message || 'Logout failed'
            );

            throw err;
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
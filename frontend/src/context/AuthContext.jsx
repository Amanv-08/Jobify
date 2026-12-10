import { createContext, useEffect, useState } from 'react';
import API from '../services/api';


/* Create authentication context */
const AuthContext = createContext();

/* provider component */
export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getCurrentUser = async () => {
            try {
                const response = await API.get('/auth/me');

                setUser(response.data.user);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        getCurrentUser();
    }, []);

    const logout = async () => {
        try {
            await API.post('/auth/logout');

            setUser(null);
        } catch (err) {
            console.log(err)
        }
    };

    return (
        <AuthContext.Provider value={{ user, setUser, loading, logout }} >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
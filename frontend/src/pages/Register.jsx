
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api.js';
import AuthContext from '../context/AuthContext.jsx';

import AuthHeader from '../components/auth/AuthHeader';
import RegisterForm from '../components/auth/RegisterForm';

function Register() {

    // Form states
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('seeker');

    const { setUser } = useContext(AuthContext);

    const navigate = useNavigate();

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

            setUser(response.data.user);

            navigate('/');

        } catch (err) {
            console.log(
                err.response?.data?.message || 'User registration failed'
            );
        }
    };

    return (
        <div className='flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-white'>

            {/* Register Card */}
            <div className='w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl'>

                <AuthHeader
                    title='Create Account'
                    description='Join Jobify and find your next opportunity'
                />

                <RegisterForm
                    name={name}
                    setName={setName}
                    email={email}
                    setEmail={setEmail}
                    password={password}
                    setPassword={setPassword}
                    role={role}
                    setRole={setRole}
                    onSubmit={handleRegister}
                />

            </div>
        </div>
    );
};

export default Register;
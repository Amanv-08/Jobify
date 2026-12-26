
import Navbar from '../components/Navbar.jsx';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className='min-h-screen bg-slate-950 text-white'>
            <Navbar />

            <main className='flex min-h-[80vh] flex-col items-center justify-center px-6 text-center'>
                <span className='mb-5 rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400'>
                    Your Career Starts Here
                </span>

                <h2 className='max-w-3xl text-5xl font-bold leading-tight md:text-7xl'>
                    Find Your Dream Job With Jobify
                </h2>

                <p className='mt-6 max-w-xl text-lg text-slate-400'>
                    Discover opportunities, connect with recruiters,
                    and take the next step in your career.
                </p>

                <Link
                    to='/jobs'
                    className='mt-8 rounded-lg bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700'>
                    Explore Jobs
                </Link>
            </main>
        </div>
    );
};

export default Home;
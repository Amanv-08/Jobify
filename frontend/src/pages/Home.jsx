import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <nav className="flex items-center justify-between px-8 py-5">
                <h1 className="text-2xl font-bold text-blue-400">
                    Jobify
                </h1>

                <div className="flex gap-6 text-slate-300">
                    <Link to='/'>Home</Link>
                    <Link to='/jobs'>Find Jobs</Link>
                    <a href="#about">About</a>
                </div>

                <button className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-700">
                    Get Started
                </button>
            </nav>

            <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
                <span className="mb-5 rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
                    Your Career Starts Here
                </span>

                <h2 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
                    Find Your Dream Job With Jobify
                </h2>

                <p className="mt-6 max-w-xl text-lg text-slate-400">
                    Discover opportunities, connect with recruiters,
                    and take the next step in your career.
                </p>

                <button className="mt-8 rounded-lg bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700">
                    Explore Jobs
                </button>
            </main>
        </div>
    );
};

export default Home;
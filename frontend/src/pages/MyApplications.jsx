
import { useEffect, useState } from 'react';
import API from '../services/api';

function MyApplications() {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    /* Different colors for different application statuses */
    const statusStyles = {
        pending: 'bg-yellow-500/20 text-yellow-400',
        shortlisted: 'bg-blue-500/20 text-blue-400',
        accepted: 'bg-green-500/20 text-green-400',
        rejected: 'bg-red-500/20 text-red-400',
    };

    useEffect(() => {

        const fetchApplications = async () => {
            try {
                const response = await API.get('/applications/my-applications');

                setApplications(response.data.applications);

            } catch (err) {
                setError(err.response?.data?.message || 'Applications fetch failed' );
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();

    }, []);

    if (loading) {
        return (
            <p className='text-center text-white mt-10'>
                Loading applications...
            </p>
        );
    };

    if (error) {
        return (
            <p className='text-center text-red-400 mt-10'>
                {error}
            </p>
        );
    };

    if (applications.length === 0) {
        return (
            <p className='text-center text-white mt-10'>
                No applications found.
            </p>
        );
    };

    return (
        <div className='min-h-screen bg-slate-950 px-6 py-10'>

            <div className='max-w-5xl mx-auto'>

                <h1 className='text-3xl font-bold text-white mb-8'>
                    My Applications
                </h1>

                <div className='grid gap-6'>

                    {applications.map((application) => (

                        <div
                            key={application._id}
                            className='bg-slate-900 border border-slate-700 rounded-xl p-6'
                        >

                            {application.job ? (
                                <>
                                    <h2 className='text-xl font-semibold text-white'>
                                        {application.job.title}
                                    </h2>

                                    <p className='text-blue-400 mt-2'>
                                        {application.job.company}
                                    </p>

                                    <p className='text-slate-400 mt-2'>
                                        {application.job.location}
                                    </p>
                                </>
                            ) : (
                                <p className='text-slate-400'>
                                    Job details unavailable
                                </p>
                            )}

                            <div className='mt-2 flex items-center gap-3'>

                                <span className='text-slate-300'>
                                    Application Status:
                                </span>

                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${statusStyles[application.status] || 'bg-slate-700 text-white'}`}
                                >
                                    {application.status}
                                </span>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
};

export default MyApplications;

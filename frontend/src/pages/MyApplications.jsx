
import { useEffect, useState } from 'react';
import API from '../services/api';

import ApplicationCard from '../components/applications/ApplicationCard';

function MyApplications() {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        const fetchApplications = async () => {
            try {
                setError('');
                const response = await API.get('/applications/my-applications');

                setApplications(response.data.applications);

            } catch (err) {
                setError(err.response?.data?.message || 'Applications fetch failed');
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();

    }, []);

    if (loading) {
        return (
            <div className='min-h-screen bg-slate-950 flex justify-center items-center'>

                <div className='flex items-center gap-3 text-blue-400'>

                    <div className='w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin'></div>

                    <span className='font-medium'>
                        Loading Applications...
                    </span>

                </div>

            </div>
        );
    }

    if (error) {
        return (
            <p className='text-center text-red-400 mt-10'>
                {error}
            </p>
        );
    }

    return (
        <div className='min-h-screen bg-slate-950 px-6 py-10'>

            <div className='max-w-5xl mx-auto'>

                <h1 className='text-3xl font-bold text-white mb-8'>
                    My Applications
                </h1>

                {/* Empty state */}
                {applications.length === 0 ? (
                    <p className='text-center text-slate-400'>
                        You haven't applied for any jobs yet.
                    </p>
                ) : (
                    /* Applications list */
                    <div className='grid gap-6'>

                        {applications.map((application) => (
                            <ApplicationCard
                                key={application._id}
                                application={application}
                            />
                        ))}

                    </div>
                )}

            </div>

        </div>
    );

};

export default MyApplications;
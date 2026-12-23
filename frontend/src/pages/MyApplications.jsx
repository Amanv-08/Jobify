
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

    /* Application progress stages */
    const statusSteps = [
        'pending',
        'shortlisted',
        'accepted',
    ];

    useEffect(() => {

        const fetchApplications = async () => {
            try {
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

                {loading && (
                    <p className='text-slate-300 text-center'>
                        Loading applications...
                    </p>
                )}

                {!loading && error && (
                    <p className='text-red-400 text-center'>
                        {error}
                    </p>
                )}

                {!loading && !error && applications.length === 0 && (
                    <p className='text-slate-400 text-center'>
                        You haven't applied for any jobs yet.
                    </p>
                )}

                {/* Applications list */}
                {!loading && !error && applications.length > 0 && (
                    <div className='grid gap-6'>

                        {applications.map((application) => {

                            const currentStep = statusSteps.indexOf( application.status);

                            return (
                                <div
                                    key={application._id}
                                    className='bg-slate-900 border border-slate-800 rounded-xl p-6'
                                >

                                    {/* Job details */}
                                    <div className='flex flex-col sm:flex-row sm:justify-between gap-4'>

                                        <div>
                                            <h2 className='text-xl font-semibold text-white'>
                                                {application.job?.title || 'Job Title'}
                                            </h2>

                                            <p className='text-slate-400 mt-1'>
                                                {application.job?.company}
                                            </p>

                                            <p className='text-slate-400 text-sm mt-1'>
                                                {application.job?.location}
                                            </p>

                                            <p className='text-slate-500 text-sm mt-2'>
                                                Applied On: { new Date( application.createdAt ).toLocaleDateString('en-IN') }
                                            </p>
                                        </div>

                                        {/* Application status badge */}
                                        <div>
                                            <span
                                                className={`inline-block px-4 py-2 rounded-full text-sm font-medium capitalize ${statusStyles[application.status] ||'bg-slate-700 text-white'}`}
                                            >
                                                {application.status?.replace('-', ' ')}
                                            </span>
                                        </div>

                                    </div>

                                    {/* Progress indicator - hidden for rejected applications */}
                                    {application.status !== 'rejected' &&
                                        currentStep !== -1 && (

                                            <div className='mt-8'>

                                                <div className='flex items-start'>

                                                    {statusSteps.map((step, index) => (
                                                        <div
                                                            key={step}
                                                            className='flex-1 flex items-start'
                                                        >

                                                            {/* Circle and label */}
                                                            <div className='flex flex-col items-center'>

                                                                <div
                                                                    className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${index <= currentStep ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400' }`}
                                                                >
                                                                    {index + 1}
                                                                </div>

                                                                <p className='text-xs text-slate-300 mt-2 capitalize'>
                                                                    {step}
                                                                </p>

                                                            </div>

                                                            {/* Connecting line */}
                                                            {index !== statusSteps.length - 1 && (
                                                                <div
                                                                    className={`h-1 flex-1 mt-4 ${index < currentStep ? 'bg-green-500' : 'bg-slate-700' }`}
                                                                />
                                                            )}

                                                        </div>
                                                    ))}

                                                </div>

                                            </div>
                                        )}

                                    {/* Rejected application message */}
                                    {application.status === 'rejected' && (
                                        <p className='mt-5 text-red-400 font-medium'>
                                            Your application was rejected.
                                        </p>
                                    )}
                                </div>
                            );
                        })}

                    </div>
                )}

            </div>

        </div>
    );
};

export default MyApplications;
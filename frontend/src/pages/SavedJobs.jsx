import { useState, useEffect } from 'react';
import API from '../services/api';

function SavedJobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [applyingJobId, setApplyingJobId] = useState(null);

    useEffect(() => {

        const fetchSavedJobs = async () => {
            try {
                const response = await API.get('/jobs/saved-jobs');

                setJobs(response.data.savedJob);

            } catch (err) {
                console.log(err.response?.data?.message || 'Failed to fetch saved jobs');
            } finally {
                setLoading(false);
            }
        };

        fetchSavedJobs();

    }, []);

    const handleUnsaveJob = async (jobId) => {
        try {
            setMessage('');

            const response = await API.delete(`/jobs/${jobId}/save`);

            setJobs((prevJobs) =>
                prevJobs.filter((job) => job._id !== jobId)
            );

            setMessage(response.data.message || 'Job removed from saved jobs!');

        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to unsave job');
        }
    };

    const handleApply = async (jobId) => {
        try {
            setApplyingJobId(jobId);
            setMessage('');

            const response = await API.post(`/applications/${jobId}/apply`);

            setMessage(response.data.message || 'Application submitted successfully!');

        } catch (err) {
            setMessage(err.response?.data?.message || 'Application failed');
        } finally {
            setApplyingJobId(null);
        }
    };

    if (loading) {
        return <p>Loading saved jobs...</p>;
    }

    return (
        <div className='min-h-screen bg-slate-950 p-6'>
            <h1 className='text-3xl font-bold text-white mb-6'>
                My Saved Jobs
            </h1>

            {message && (
                <p className='text-blue-400 mb-5'>
                    {message}
                </p>
            )}

            {jobs.length === 0 ? (
                <p className='text-slate-400'>
                    You have not saved any jobs yet.
                </p>
            ) : (
                <div className='grid gap-6'>
                    {jobs.map((job) => (
                        <div
                            key={job._id}
                            className='bg-slate-900 border border-slate-700 rounded-xl p-6'
                        >
                            <h2 className='text-xl font-semibold text-white'>
                                {job.title}
                            </h2>

                            <p className='text-blue-400 mt-2'>
                                {job.company}
                            </p>

                            <p className='text-slate-400 mt-2'>
                                {job.location}
                            </p>

                            <p className='text-slate-300 mt-2'>
                                Experience: {job.experienceLevel}
                            </p>

                            <p className='text-slate-300 mt-2'>
                                Employment: {job.employmentType}
                            </p>

                            <p className='text-slate-300 mt-2'>
                                Salary: ₹{job.salary?.min} - ₹{job.salary?.max}
                            </p>

                            <button
                                onClick={() => handleApply(job._id)}
                                disabled={applyingJobId === job._id}
                                className='mt-5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white px-5 py-2 rounded-lg'
                            >
                                {applyingJobId === job._id ? 'Applying...' : 'Apply Now'}
                            </button>

                            <button
                                onClick={() => handleUnsaveJob(job._id)}
                                className='mt-5 ml-3 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg'
                            >
                                Unsave Job
                            </button>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
};

export default SavedJobs;
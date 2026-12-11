import { useState, useEffect } from 'react';
import API from '../services/api';

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const [applyingJobId, setApplyingJobId] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const jobs = async () => {
            try {
                const response = await API.get('/jobs');

                setJobs(response.data.jobs);

            } catch (err) {
                console.log(err.response?.data?.message || 'jobs fetch failed');
            } finally {
                setLoading(false);
            }
        };

        jobs();
    }, []);

    const handleApply = async (jobId) => {
        try {
            setApplyingJobId(jobId);
            setMessage('');

            const response = await API.post(`/applications/${jobId}/apply`);

        } catch (err) {
            setMessage(
                err.response?.data?.message || 'Application failed'
            );
        } finally {
            setApplyingJobId(null);
        }
    };

    if (loading) {
        return (
            <p className='text-center text-white mt-10'>
                Loading jobs...
            </p>
        );
    };

    if (jobs.length === 0) {
        return (
            <p className='text-center text-white mt-10'>
                No jobs available.
            </p>
        );
    };

    return (
        <div className='min-h-screen bg-slate-950 px-6 py-10'>
            <div className='max-w-5xl mx-auto'>
                <h1 className='text-3xl font-bold text-white mb-8'>Find Your DreamJob</h1>

                {message && (
                    <p className='text-blue-400 mb-4'>
                        {message}
                    </p>
                )}

                <div className='grid gap-6'>
                    {jobs.map((job) => (
                        <div key={job._id}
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

                            <div className='flex flex-wrap gap-2 mt-3'>
                                {job.skills?.map((skill, index) => (
                                    <span
                                        key={index}
                                        className='bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm'
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <button
                                onClick={() => handleApply(job._id)}
                                disabled={applyingJobId === job._id}
                                className='mt-5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white px-5 py-2 rounded-lg'
                            >
                                {applyingJobId === job._id ? 'Applying...' : 'Apply Now'}
                            </button>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Jobs;
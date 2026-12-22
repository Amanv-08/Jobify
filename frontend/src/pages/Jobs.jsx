import { useState, useEffect } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const [applyingJobId, setApplyingJobId] = useState(null);
    const [message, setMessage] = useState('');

    const [savedJobs, setSavedJobs] = useState([]);

    useEffect(() => {
        const jobs = async () => {
            try {
                const response = await API.get('/jobs');

                setJobs(response.data.jobs);

                const savedResponse = await API.get('/jobs/saved-jobs');

                setSavedJobs(savedResponse.data.savedJob.map((job) => job._id));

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

            await API.post(`/applications/${jobId}/apply`);

        } catch (err) {
            setMessage(
                err.response?.data?.message || 'Application failed'
            );
        } finally {
            setApplyingJobId(null);
        }
    };

    const handleSaveJob = async (jobId) => {
        try {
            setMessage('');

            const response = await API.post(`/jobs/${jobId}/save`);

            setSavedJobs((prevJobs) => [...prevJobs, jobId]);

            setMessage(response.data.message || 'Job saved successfully!');

        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to save job');
        }
    };

    const handleUnsaveJob = async (jobId) => {
        try {
            setMessage('');

            const response = await API.delete(`/jobs/${jobId}/save`);

            setSavedJobs((prevJobs) =>
                prevJobs.filter((id) => id !== jobId)
            );

            setMessage(response.data.message || 'Job removed from saved jobs!');

        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to remove saved job');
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

                            <Link
                                to={`/jobs/${job._id}`}
                                className='mt-5 inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg'
                            >
                                View Details
                            </Link>
                            <button
                                onClick={() => handleApply(job._id)}
                                disabled={applyingJobId === job._id}
                                className='mt-5 ml-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white px-5 py-2 rounded-lg'
                            >
                                {applyingJobId === job._id ? 'Applying...' : 'Apply Now'}
                            </button>

                            <button
                                onClick={() =>
                                    savedJobs.includes(job._id)
                                        ? handleUnsaveJob(job._id)
                                        : handleSaveJob(job._id)
                                }
                                className={`mt-5 mr-3 ml-3 text-white px-5 py-2 rounded-lg ${savedJobs.includes(job._id)
                                    ? 'bg-red-600 hover:bg-red-700'
                                    : 'bg-green-600 hover:bg-green-700'
                                    }`}
                            >
                                {savedJobs.includes(job._id) ? 'Unsave Job' : 'Save Job'}
                            </button>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Jobs;
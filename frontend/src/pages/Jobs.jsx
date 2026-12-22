import { useState, useEffect } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const [applyingJobId, setApplyingJobId] = useState(null);
    const [message, setMessage] = useState('');

    const [savedJobs, setSavedJobs] = useState([]);
    const [search, setSearch] = useState('');
    const [location, setLocation] = useState('');
    const [employmentType, setEmploymentType] = useState('');

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [savingJobId, setSavingJobId] = useState(null);
    const [actionType, setActionType] = useState('');

    useEffect(() => {

        const timer = setTimeout(async () => {
            try {
                setLoading(true);

                const response = await API.get('/jobs', {
                    params: {
                        search,
                        location,
                        employmentType,
                        page,
                        limit: 10,
                    }
                });

                setJobs(response.data.jobs);
                setTotalPages(response.data.totalPages);

            } catch (err) {
                console.log(err.response?.data?.message || 'Jobs fetch failed');
            } finally {
                setLoading(false);
            }
        }, 500);

        {/* Cleanup: cancel previous timer if user types again */ }
        return () => clearTimeout(timer);

    }, [search, location, employmentType, page]);

    useEffect(() => {
        const fetchSavedJobs = async () => {
            try {
                const savedResponse = await API.get('/jobs/saved-jobs');

                setSavedJobs(
                    savedResponse.data.savedJob.map((job) => job._id)
                );

            } catch (err) {
                console.log(err.response?.data?.message || 'Failed to fetch saved jobs');
            }
        };

        fetchSavedJobs();
    }, []);

    const handleApply = async (jobId) => {
        try {
            setApplyingJobId(jobId);
            setMessage('');

            const response = await API.post(`/applications/${jobId}/apply`);
            setMessage(response.data.message || 'Application submitted successfully!');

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
            setSavingJobId(jobId);
            setActionType('save');
            setMessage('');

            const response = await API.post(`/jobs/${jobId}/save`);

            setSavedJobs((prevJobs) => prevJobs.includes(jobId) ? prevJobs :[...prevJobs, jobId]);

            setMessage(response.data.message || 'Job saved successfully!');

        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to save job');
        } finally {
            setSavingJobId(null);
        }
    };

    const handleUnsaveJob = async (jobId) => {
        try {
            setSavingJobId(jobId);
            setActionType('unsave');
            setMessage('');

            const response = await API.delete(`/jobs/${jobId}/save`);

            setSavedJobs((prevJobs) =>
                prevJobs.filter((id) => id !== jobId)
            );

            setMessage(response.data.message || 'Job removed from saved jobs!');

        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to remove saved job');
        } finally {
            setSavingJobId(null);
        }
    };


    return (
        <div className='min-h-screen bg-slate-950 px-6 py-10'>
            <div className='max-w-5xl mx-auto'>
                <h1 className='text-3xl font-bold text-white mb-8'>Find Your DreamJob</h1>

                {/* Search jobs by title or company */}
                <input
                    type='text'
                    placeholder='Search by job title or company...'
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1)
                    }}
                    className='w-full rounded-lg border p-3 mb-5'
                />

                <select
                    value={location}
                    onChange={(e) => {
                        setLocation(e.target.value);
                        setPage(1)
                    }}
                    className='w-full rounded-lg border p-3 mb-5'
                >
                    <option value=''>All Locations</option>
                    <option value='Lucknow'>Lucknow</option>
                    <option value='Delhi'>Delhi</option>
                    <option value='Mumbai'>Mumbai</option>
                    <option value='Bangalore'>Bangalore</option>
                    <option value='Remote'>Remote</option>
                </select>
                {message && (
                    <p className='text-blue-400 mb-4'>
                        {message}
                    </p>
                )}

                {/* Filter jobs by employment type */}
                <select
                    value={employmentType}
                    onChange={(e) => {
                        setEmploymentType(e.target.value);
                        setPage(1)
                    }}
                    className='w-full rounded-lg border p-3 mb-5'
                >
                    <option value=''>All Employment Types</option>
                    <option value='full-time'>Full Time</option>
                    <option value='part-time'>Part Time</option>
                    <option value='internship'>Internship</option>
                    <option value='contract'>Contract</option>
                </select>

                <button
                    onClick={() => {
                        setSearch('');
                        setLocation('');
                        setEmploymentType('');
                        setPage(1);
                    }}
                    className='bg-red-600 text-white px-5 py-2 rounded-lg mb-5'
                >
                    Clear Filters
                </button>

                {loading && (
                    <p className='text-blue-400 mb-4'>
                        Updating jobs...
                    </p>
                )}


                <div className='grid gap-6'>
                    {jobs.length > 0 ? (
                        jobs.map((job) => (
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
                                    disabled={savingJobId === job._id}
                                    className={`mt-5 mr-3 ml-3 text-white px-5 py-2 rounded-lg ${savedJobs.includes(job._id)
                                        ? 'bg-red-600 hover:bg-red-700'
                                        : 'bg-green-600 hover:bg-green-700'
                                        }`}
                                >
                                    {savingJobId === job._id ? actionType === 'save' ? 'Saving...' : 'Removing...' : savedJobs.includes(job._id) ? 'Unsave Job' : 'Save Job'}

                                </button>

                            </div>

                        ))
                    ) : (
                        <p className='text-center text-white mt-10'>
                            No jobs available. Try another search!
                        </p>
                    )}

                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className='flex justify-center items-center gap-4 mt-8'>

                        {/* Previous Page Button */}
                        <button
                            onClick={() => setPage((prevPage) => prevPage - 1)}
                            disabled={page === 1 || loading}
                            className='bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white px-5 py-2 rounded-lg'
                        >
                            Previous
                        </button>

                        {/* Current Page Information */}
                        <span className='text-white font-medium'>
                            Page {page} of {totalPages}
                        </span>

                        {/* Next Page Button */}
                        <button
                            onClick={() => setPage((prevPage) => prevPage + 1)}
                            disabled={page === totalPages || loading}
                            className='bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white px-5 py-2 rounded-lg'
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Jobs;
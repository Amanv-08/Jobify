import { useState, useEffect } from 'react';
import API from '../services/api';

import JobFilters from '../components/jobs/JobFilters';
import JobCard from '../components/jobs/JobCard';
import JobPagination from '../components/jobs/JobPagination';

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const [applyingJobId, setApplyingJobId] = useState(null);
    const [message, setMessage] = useState({
        text: '',
        type: ''
    });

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

    {/* Automatically hide success/error message after 3 seconds */ }
    useEffect(() => {
        if (!message.text) return;

        const timer = setTimeout(() => {
            setMessage({ text: '', type: '' });
        }, 3000);

        return () => clearTimeout(timer);
    }, [message]);

    const handleApply = async (jobId) => {
        try {
            setApplyingJobId(jobId);
            setMessage({ text: '', type: '' });

            const response = await API.post(`/applications/${jobId}/apply`);

            setMessage({
                text: response.data.message || 'Application submitted successfully!',
                type: 'success'
            });

        } catch (err) {
            setMessage({
                text: err.response?.data?.message || 'Application failed',
                type: 'error'
            });
        } finally {
            setApplyingJobId(null);
        }
    };

    const handleSaveJob = async (jobId) => {
        try {
            setSavingJobId(jobId);
            setActionType('save');
            setMessage({ text: '', type: '' });

            const response = await API.post(`/jobs/${jobId}/save`);

            setSavedJobs((prevJobs) =>
                prevJobs.includes(jobId) ? prevJobs : [...prevJobs, jobId]
            );

            setMessage({
                text: response.data.message || 'Job saved successfully!',
                type: 'success'
            });

        } catch (err) {
            setMessage({
                text: err.response?.data?.message || 'Failed to save job',
                type: 'error'
            });
        } finally {
            setSavingJobId(null);
        }
    };

    const handleUnsaveJob = async (jobId) => {
        try {
            setSavingJobId(jobId);
            setActionType('unsave');
            setMessage({ text: '', type: '' });

            const response = await API.delete(`/jobs/${jobId}/save`);

            setSavedJobs((prevJobs) =>
                prevJobs.filter((id) => id !== jobId)
            );

            setMessage({
                text: response.data.message || 'Job removed from saved jobs!',
                type: 'success'
            });

        } catch (err) {
            setMessage({
                text: err.response?.data?.message || 'Failed to remove saved job',
                type: 'error'
            });
        } finally {
            setSavingJobId(null);
        }
    };

    return (
        <div className='min-h-screen bg-slate-950 px-4 sm:px-6 py-8 md:py-10'>
            <div className='max-w-7xl mx-auto'>
                <div className='mb-8'>
                    <h1 className='text-3xl md:text-4xl font-bold text-white'>
                        Find Your <span className='text-blue-500'>Dream Job</span>
                    </h1>

                    <p className='text-slate-400 mt-2'>
                        Explore opportunities and find the right job for your career.
                    </p>

                </div>

                {/* Job Filters Component */}
                <JobFilters
                    search={search}
                    setSearch={(value) => {
                        setSearch(value);
                        setPage(1);
                    }}
                    location={location}
                    setLocation={(value) => {
                        setLocation(value);
                        setPage(1);
                    }}
                    employmentType={employmentType}
                    setEmploymentType={(value) => {
                        setEmploymentType(value);
                        setPage(1);
                    }}
                    onClearFilters={() => {
                        setSearch('');
                        setLocation('');
                        setEmploymentType('');
                        setPage(1);
                    }}
                    jobsCount={jobs.length}
                />

                {/* Success / Error Message */}
                {message.text && (
                    <div
                        className={`px-5 py-3 rounded-xl mb-6 border font-medium ${message.type === 'success'
                            ? 'bg-green-500/10 border-green-500/30 text-green-400'
                            : 'bg-red-500/10 border-red-500/30 text-red-400'
                            }`}
                    >
                        {message.text}
                    </div>
                )}

                {loading && (
                    <div className='flex justify-center items-center py-12'>
                        <div className='flex items-center gap-3 text-blue-400'>
                            <div className='w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin'></div>
                            <span className='font-medium'>Loading jobs...</span>
                        </div>
                    </div>
                )}

                {/* Jobs List */}
                {!loading && (
                    jobs.length > 0 ? (
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6'>
                            {jobs.map((job) => (
                                <JobCard
                                    key={job._id}
                                    job={job}
                                    savedJobs={savedJobs}
                                    applyingJobId={applyingJobId}
                                    savingJobId={savingJobId}
                                    actionType={actionType}
                                    onApply={handleApply}
                                    onSave={handleSaveJob}
                                    onUnsave={handleUnsaveJob}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className='flex flex-col items-center justify-center text-center min-h-[40vh] w-full'>
                            <div className='bg-slate-900 border border-slate-700 rounded-2xl p-10 max-w-md w-full'>
                                <h3 className='text-xl font-semibold text-white'>
                                    No Jobs Found
                                </h3>

                                <p className='text-slate-400 mt-2'>
                                    Try changing your search or filters to find more opportunities.
                                </p>
                            </div>
                        </div>
                    )
                )}

                {/* Job Pagination */}
                {!loading && jobs.length > 0 && (
                    <JobPagination
                        page={page}
                        totalPages={totalPages}
                        loading={loading}
                        setPage={setPage}
                    />
                )}

            </div>
        </div>
    );
};

export default Jobs;
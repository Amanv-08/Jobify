import { useState, useEffect } from 'react';
import API from '../services/api';

import JobFilters from '../components/jobs/JobFilters';
import JobCard from '../components/jobs/JobCard';
import JobPagination from '../components/jobs/JobPagination';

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

            setSavedJobs((prevJobs) => prevJobs.includes(jobId) ? prevJobs : [...prevJobs, jobId]);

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
                />

                {loading && (
                    <p className='text-blue-400 mb-4'>
                        Updating jobs...
                    </p>
                )}

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {jobs.length > 0 ? (
                        jobs.map((job) => (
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
                        ))
                    ) : (
                        <p className='text-center text-white mt-10'>
                            No jobs available. Try another search!
                        </p>
                    )}

                </div>

                {/* Job Pagination Component */}
                <JobPagination
                    page={page}
                    totalPages={totalPages}
                    loading={loading}
                    setPage={setPage}
                />
            </div>
        </div>
    );
};

export default Jobs;
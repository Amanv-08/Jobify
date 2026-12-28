import { useState, useEffect } from 'react';
import API from '../services/api';

import JobCard from '../components/jobs/JobCard';

function SavedJobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const [message, setMessage] = useState('');

    const [applyingJobId, setApplyingJobId] = useState(null);
    const [savingJobId, setSavingJobId] = useState(null);

    // Fetch saved jobs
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
            setSavingJobId(jobId);
            setMessage('');

            const response = await API.delete(`/jobs/${jobId}/save`);

            setJobs((prevJobs) =>
                prevJobs.filter((job) => job._id !== jobId)
            );

            setMessage(response.data.message || 'Job removed from saved jobs!');

        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to unsave job');
        } finally {
            setSavingJobId(null);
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
        return (
            <div className='min-h-screen bg-slate-950 flex justify-center items-center'>

                <div className='flex items-center gap-3 text-blue-400'>

                    <div className='w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin'></div>

                    <span className='font-medium'>
                        Loading saved jobs...
                    </span>

                </div>

            </div>
        );
    }

    return (
        <div className='min-h-screen bg-slate-950 px-6 py-10'>
            <div className='max-w-7xl mx-auto'>

                {/* Page Heading */}
                <h1 className='text-3xl font-bold text-white mb-8'>
                    My Saved Jobs
                </h1>

                {/* Success / Error Message */}
                {message && (
                    <p className='text-blue-400 mb-6'>
                        {message}
                    </p>
                )}

                {/* Empty State */}
                {jobs.length === 0 ? (

                    <div className='text-center py-16 bg-slate-900 border border-slate-700 rounded-xl'>

                        <p className='text-slate-400 text-lg'>
                            You have not saved any jobs yet.
                        </p>

                    </div>

                ) : (

                    /* Saved Jobs Grid */
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>

                        {jobs.map((job) => (
                            <JobCard
                                key={job._id}
                                job={job}
                                savedJobs={jobs.map((savedJob) => savedJob._id)}
                                applyingJobId={applyingJobId}
                                savingJobId={savingJobId}
                                actionType='unsave'
                                onApply={handleApply}
                                onUnsave={handleUnsaveJob}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SavedJobs;
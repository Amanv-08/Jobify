
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

import API from '../services/api';

import JobInfo from '../components/jobDetails/JobInfo';
import JobSkills from '../components/jobDetails/JobSkills';
import JobActions from '../components/jobDetails/JobActions';

function JobDetails() {

    const { id } = useParams();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    const [applying, setApplying] = useState(false);
    const [saving, setSaving] = useState(false);

    const [isSaved, setIsSaved] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {

        const fetchJob = async () => {
            try {
                setLoading(true);
                setJob(null);
                setIsSaved(false);
                setError('');
                const response = await API.get(`/jobs/${id}`);

                setJob(response.data.job);

                try {
                    const savedResponse = await API.get('/jobs/saved-jobs');

                    const savedJobIds = savedResponse.data.savedJob.map(
                        (savedJob) => savedJob._id
                    );

                    setIsSaved(savedJobIds.includes(id));

                } catch {
                    console.log('Failed to fetch saved jobs');
                }

            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch job details');
            } finally {
                setLoading(false);
            }
        };

        fetchJob();

    }, [id]);

    const handleApply = async () => {
        try {
            setApplying(true);
            setMessage('');

            const response = await API.post(`/applications/${id}/apply`);

            setMessage(response.data.message || 'Application submitted successfully!');

        } catch (err) {
            setMessage(err.response?.data?.message || 'Application failed');
        } finally {
            setApplying(false);
        }
    };

    const handleSaveJob = async () => {
        try {
            setSaving(true);
            setMessage('');

            if (isSaved) {

                const response = await API.delete(`/jobs/${id}/save`);

                setIsSaved(false);
                setMessage(response.data.message || 'Job removed from saved jobs!');

            } else {

                const response = await API.post(`/jobs/${id}/save`);

                setIsSaved(true);
                setMessage(response.data.message || 'Job saved successfully!');

            }

        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to update saved job');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className='min-h-screen bg-slate-950 flex justify-center items-center'>

                <div className='flex items-center gap-3 text-blue-400'>

                    <div className='w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin'></div>

                    <span className='font-medium'>
                        Loading job details...
                    </span>

                </div>

            </div>
        );
    };

    if (!job) {
        return (
            <div className='min-h-screen bg-slate-950 flex items-center justify-center px-4'>

                <div className='max-w-md w-full bg-slate-900 border border-slate-700 rounded-xl p-8 text-center'>

                    <h2 className='text-2xl font-bold text-white mb-3'>
                        {error || 'Job Not Found'}
                    </h2>

                    <p className='text-slate-400 mb-5'>
                        This job may have been removed or is no longer available.
                    </p>

                    <Link
                        to='/jobs'
                        className='inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-colors'
                    >
                        Back to Jobs
                    </Link>

                </div>

            </div>
        );
    }

    return (
        <div className='min-h-screen bg-slate-950 px-4 sm:px-6 py-8 md:py-10'>

            <div className='max-w-7xl mx-auto'>

                {/* Page Heading */}
                <div className='mb-8'>

                    <h1 className='text-3xl md:text-4xl font-bold text-white'>
                        Job <span className='text-blue-500'>Details</span>
                    </h1>

                    <p className='text-slate-400 mt-2'>
                        Explore opportunities and find your dream job.
                    </p>

                </div>

                {/* Full Width Job Card */}
                <div className='w-full bg-slate-900 border border-slate-700 rounded-xl p-5 sm:p-8 hover:border-blue-500 transition-all duration-300 shadow-md hover:shadow-blue-500/10'>

                    <JobInfo job={job} />

                    <JobSkills skills={job.skills} />

                    <JobActions
                        onApply={handleApply}
                        onSave={handleSaveJob}
                        applying={applying}
                        saving={saving}
                        isSaved={isSaved}
                        message={message}
                    />

                </div>

            </div>

        </div>
    );
};

export default JobDetails;
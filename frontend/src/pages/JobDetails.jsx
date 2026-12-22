
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';

function JobDetails() {

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    const [applying, setApplying] = useState(false);
    const [message, setMessage] = useState('');

    const [isSaved, setIsSaved] = useState(false);
    const [saving, setSaving] = useState(false);

    /* Get job ID from URL */
    const { id } = useParams();

    useEffect(() => {

        const fetchJob = async () => {
            try {
                const response = await API.get(`/jobs/${id}`);

                setJob(response.data.job);

                const savedResponse = await API.get('/jobs/saved-jobs');

                const savedJobIds = savedResponse.data.savedJob.map(
                    (savedJob) => savedJob._id
                );

                setIsSaved(savedJobIds.includes(id));

            } catch (err) {
                console.log(err.response?.data?.message || 'Failed to fetch job');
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

                await API.delete(`/jobs/${id}/save`);

                setIsSaved(false);
                setMessage('Job removed from saved jobs!');

            } else {

                await API.post(`/jobs/${id}/save`);

                setIsSaved(true);
                setMessage('Job saved successfully!');
            }

        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to update saved job');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading job details...</p>;
    }

    if (!job) {
        return <p>Job not found!</p>;
    }

    return (
        <div className='min-h-screen bg-slate-950 p-6'>

            <div className='max-w-4xl mx-auto bg-slate-900 border border-slate-700 rounded-xl p-8'>

                <h1 className='text-3xl font-bold text-white'>
                    {job.title}
                </h1>

                <p className='text-blue-400 mt-3 text-xl'>
                    {job.company}
                </p>

                <p className='text-slate-400 mt-3'>
                    Location: {job.location}
                </p>

                <p className='text-slate-300 mt-3'>
                    Employment: {job.employmentType}
                </p>

                <p className='text-slate-300 mt-3'>
                    Experience: {job.experienceLevel}
                </p>

                <p className='text-slate-300 mt-3'>
                    Salary: ₹{job.salary?.min} - ₹{job.salary?.max}
                </p>

                <div className='mt-6'>
                    <h2 className='text-xl font-semibold text-white'>
                        Job Description
                    </h2>

                    <p className='text-slate-300 mt-3 whitespace-pre-line'>
                        {job.description}
                    </p>
                </div>

                <div className='mt-6'>

                    <h2 className='text-xl font-semibold text-white'>
                        Required Skills
                    </h2>

                    <div className='flex flex-wrap gap-2 mt-3'>
                        {job.skills?.map((skill, index) => (
                            <span
                                key={index}
                                className='bg-slate-800 text-blue-400 px-3 py-2 rounded-lg'
                            >
                                {skill}
                            </span>
                        ))}
                    </div>

                </div>

                {message && (
                    <p className='mt-5 text-blue-400'>
                        {message}
                    </p>
                )}

                <button
                    onClick={handleApply}
                    disabled={applying}
                    className='mt-6 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white px-6 py-3 rounded-lg'
                >
                    {applying ? 'Applying...' : 'Apply Now'}
                </button>

                <button
                    onClick={handleSaveJob}
                    disabled={saving}
                    className={`mt-6 ml-3 text-white px-6 py-3 rounded-lg disabled:bg-slate-600 ${isSaved
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                >
                    {saving
                        ? 'Please wait...'
                        : isSaved
                            ? 'Unsave Job'
                            : 'Save Job'}
                </button>

                <Link
                    to='/jobs'
                    className='ml-3 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg inline-block'
                >
                    Back to Jobs
                </Link>

            </div>
        </div>
    );
}

export default JobDetails;
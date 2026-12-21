import { useEffect, useState } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';

function RecruiterDashboard() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const [applicants, setApplicants] = useState([]);
    const [selectedJobId, setSelectedJobId] = useState(null);
    const [applicantsLoading, setApplicantsLoading] = useState(false);

    const [message, setMessage] = useState('');

    useEffect(() => {

        const fetchMyJobs = async () => {
            try {
                const response = await API.get('/jobs/recruiter/my-jobs');

                setJobs(response.data.jobs);

            } catch (err) {
                console.log(err.response?.data?.message || 'Failed to fetch jobs');
            } finally {
                setLoading(false);
            }
        };

        fetchMyJobs();

    }, []);

    const handleViewApplicants = async (jobId) => {
        try {
            setSelectedJobId(jobId);
            setApplicants([]);
            setApplicantsLoading(true);

            const response = await API.get(`/applications/${jobId}/applicants`);

            setApplicants(response.data.applicants);

        } catch (err) {
            console.log(err.response?.data?.message || 'Failed');
        } finally {
            setApplicantsLoading(false);
        }
    };

    const handleDeleteJob = async (jobId) => {

        const confirmDelete = window.confirm('Are you sure you want to delete this job');

        if (!confirmDelete) return

        try {
            const response = await API.delete(`/jobs/${jobId}`);

            console.log(response.data.message);
            setMessage('Job deleted successfully!');

            setJobs((prevJobs) =>
                prevJobs.filter((job) => job._id !== jobId)
            );

            if (selectedJobId === jobId) {
                setSelectedJobId(null);
                setApplicants([]);
            };

        } catch (err) {
            // console.log('Delete Job Error:', err);

            setMessage(err.response?.data?.message || 'Failed to delete job');
        }
    };

    const handleUpdateStatus = async (applicationId, status) => {
        try {
            const response = await API.put(`/applications/${applicationId}/status`, { status });

            setApplicants((prevApplicants) =>
                prevApplicants.map(
                    (applicant) =>
                        applicant._id === applicationId ? { ...applicant, status } : applicant
                )
            );

            setMessage(response.data.message || 'Status updated successfully!');

            setTimeout(() => {
                setMessage('');
            }, 3000);

            console.log(response.data.message);

        } catch (err) {
            console.log('Status Update Error:', err);
            setMessage(err.response?.data?.message || 'Failed to update applicant status');
        }
    };

    if (loading) {
        return <p>Loading your jobs...</p>;
    };

    return (
        <div className='min-h-screen bg-slate-950 px-6 py-10'>

            <div className='max-w-6xl mx-auto'>

                <h1 className='text-3xl font-bold text-white mb-2'>
                    Recruiter Dashboard
                </h1>

                <p className='text-slate-400 mb-8'>
                    Manage your jobs and applicants
                </p>

                {message && (
                    <p className='mb-4 rounded-lg bg-green-900 p-3 text-green-300'>
                        {message}
                    </p>
                )}

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

                    {jobs.length === 0 ? (
                        <p className='text-slate-400'>
                            You have not posted any jobs yet.
                        </p>
                    ) : (
                        jobs.map((job) => (
                            <div
                                key={job._id}
                                className='bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 transition'
                            >

                                <h2 className='text-xl font-semibold text-white'>
                                    {job.title}
                                </h2>

                                <p className='text-blue-400 mt-2'>
                                    {job.company}
                                </p>

                                <div className='flex flex-wrap gap-3 mt-4 text-sm text-slate-400'>
                                    <span>{job.location}</span>
                                    <span>{job.employmentType}</span>
                                    <span>{job.experienceLevel}</span>
                                </div>

                                <div className='mt-6 flex flex-col gap-3 sm:flex-row'>
                                    <button
                                        onClick={() => handleViewApplicants(job._id)}
                                        className='flex-1 rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700'>
                                        View Applicants
                                    </button>

                                    <Link
                                        to={`/edit-job/${job._id}`}
                                        className='flex-1 rounded-lg bg-emerald-600 py-3 text-center font-medium text-white transition hover:bg-emerald-700'>
                                        Edit Job
                                    </Link>

                                    <button
                                        onClick={() => handleDeleteJob(job._id)}
                                        className='flex-1 rounded-lg bg-red-600 py-3 font-medium text-white hover:bg-red-700'
                                    >
                                        Delete Job
                                    </button>
                                </div>

                            </div>
                        ))
                    )}

                </div>

                {selectedJobId && (
                    <div className='mt-12'>

                        <div className='flex items-center justify-between mb-6'>
                            <div>
                                <h2 className='text-2xl font-bold text-white'>
                                    Job Applicants
                                </h2>

                                <p className='text-slate-400 mt-1'>
                                    Manage candidates who applied for this job.
                                </p>
                            </div>

                            <span className='bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full text-sm'>
                                {applicants.length} Applicants
                            </span>
                        </div>

                        {applicantsLoading ? (
                            <p className='text-slate-400'>Loading applicants...</p>
                        ) : applicants.length === 0 ? (
                            <p className='text-slate-400'>
                                No applicants found for this job.
                            </p>
                        ) : (
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>

                                {applicants.map((application) => (
                                    <div
                                        key={application._id}
                                        className='bg-slate-900 border border-slate-800 rounded-xl p-6'
                                    >

                                        <div className='flex items-center gap-4 mb-5'>

                                            <div className='w-12 h-12 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-xl font-bold'>
                                                {application.applicant.name?.charAt(0).toUpperCase()}
                                            </div>

                                            <div>
                                                <h3 className='text-lg font-semibold text-white'>
                                                    {application.applicant.name}
                                                </h3>

                                                <p className='text-sm text-slate-400'>
                                                    {application.applicant.email}
                                                </p>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${application.status === 'pending'
                                                ? 'bg-yellow-500/20 text-yellow-400'
                                                : application.status === 'shortlisted'
                                                    ? 'bg-blue-500/20 text-blue-400'
                                                    : application.status === 'accepted'
                                                        ? 'bg-green-500/20 text-green-400'
                                                        : 'bg-red-500/20 text-red-400'
                                                }`}>
                                                {application.status}
                                            </span>

                                        </div>

                                        <div className='border-t border-slate-800 pt-4'>

                                            <label className='block text-sm text-slate-400 mb-2'>
                                                Application Status
                                            </label>

                                            <select
                                                value={application.status}
                                                onChange={(e) =>
                                                    handleUpdateStatus(
                                                        application._id,
                                                        e.target.value
                                                    )
                                                }
                                                className='w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-3 outline-none focus:border-blue-500'
                                            >
                                                <option value='pending'>Pending</option>
                                                <option value='shortlisted'>Shortlisted</option>
                                                <option value='rejected'>Rejected</option>
                                                <option value='accepted'>Accepted</option>
                                            </select>

                                        </div>

                                    </div>
                                ))}

                            </div>
                        )}

                    </div>
                )}

            </div>

        </div>
    );
};

export default RecruiterDashboard;
import { useEffect, useState } from 'react';
import API from '../services/api';

import RecruiterJobList from '../components/dashboard/RecruiterJobList';
import ApplicantsList from '../components/dashboard/ApplicantsList';
import DashboardStats from '../components/dashboard/DashboardStats';
import ApplicationStatusChart from '../components/dashboard/ApplicationStatusChart';
import MonthlyApplicationsChart from '../components/dashboard/MonthlyApplicationsChart';

function RecruiterDashboard() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const [applicants, setApplicants] = useState([]);
    const [selectedJobId, setSelectedJobId] = useState(null);
    const [applicantsLoading, setApplicantsLoading] = useState(false);

    // Store recruiter dashboard statistics
    const [stats, setStats] = useState(null);

    // Track statistics loading
    const [statsLoading, setStatsLoading] = useState(true);

    const [message, setMessage] = useState('');

    // Fetch recruiter dashboard statistics
    const fetchStats = async () => {
        try {
            const response = await API.get('/applications/recruiter/stats');

            setStats(response.data);

        } catch (err) {
            console.log(err.response?.data?.message || 'Failed to fetch statistics');
        } finally {
            setStatsLoading(false);
        }
    };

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
        fetchStats();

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

                {/* Dashboard Statistics */}
                {statsLoading ? (
                    <p className='text-slate-400 mb-8'>
                        Loading statistics...
                    </p>
                ) : stats && (
                    <DashboardStats stats={stats} />
                )}

                {/* Application Status Graph */}
                <ApplicationStatusChart
                    stats={stats}
                    statsLoading={statsLoading}
                />

                {/* Monthly Applications Graph */}
                <MonthlyApplicationsChart
                    stats={stats}
                    statsLoading={statsLoading}
                />

                {message && (
                    <p className='mb-4 rounded-lg bg-green-900 p-3 text-green-300'>
                        {message}
                    </p>
                )}

                {/* Recruiter Job List */}

                <RecruiterJobList
                    jobs={jobs}
                    handleViewApplicants={handleViewApplicants}
                    handleDeleteJob={handleDeleteJob}
                />

                {/* Applicants List */}
                <ApplicantsList
                    selectedJobId={selectedJobId}
                    applicants={applicants}
                    applicantsLoading={applicantsLoading}
                    handleUpdateStatus={handleUpdateStatus}
                />

            </div>

        </div>
    );
};

export default RecruiterDashboard;
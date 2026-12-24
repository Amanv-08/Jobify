
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

import JobInfo from '../components/jobDetails/JobInfo';
import JobSkills from '../components/jobDetails/JobSkills';
import JobActions from '../components/jobDetails/JobActions';

function JobDetails() {

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    const [applying, setApplying] = useState(false);
    const [message, setMessage] = useState('');

    const [isSaved, setIsSaved] = useState(false);
    const [saving, setSaving] = useState(false);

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

                {/* Job information component */}
                <JobInfo job={job} />

                {/* Required skills component */}
                <JobSkills skills={job.skills} />

                {/* Job actions component */}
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
    );
};

export default JobDetails;
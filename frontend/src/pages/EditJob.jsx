import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../services/api';
import JobForm from '../components/job/JobForm';

function EditJob() {

    const { id } = useParams();
    // console.log(id);

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [updating, setUpdating] = useState(false);

    useEffect(() => {

        const fetchJob = async () => {
            try {
                const response = await API.get(`/jobs/${id}`);

                setJob({
                    ...response.data.job,
                    salary: {
                        min: response.data.job.salary?.min ?? '',
                        max: response.data.job.salary?.max ?? ''
                    }
                });

            } catch (err) {
                console.log('fetch job error', err);
            } finally {
                setLoading(false);
            }
        };

        fetchJob();

    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setUpdating(true);

        try {
            // Prepare updated job data
            const updatedData = {
                ...job,
                salary: {
                    min: Number(job.salary.min),
                    max: Number(job.salary.max)
                },

                skills: Array.isArray(job.skills) ? job.skills : job.skills.split(',')
                    .map(skill => skill.trim())
                    .filter(skill => skill !== '')
            };

            // Update job in backend
            await API.put(`/jobs/${id}`, updatedData);

            setMessage('Job updated successfully!');
            setMessageType('success');

        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Failed to update job.'
            );

            setMessageType('error');

        } finally {
            setUpdating(false);
        }
    };


    if (loading) {
        return <p>Loading...</p>;
    }

    if (!job) {
        return <p>Job not found</p>;
    }

    return (
        <div className='min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6'>

            <div className='mx-auto max-w-3xl'>

                {/* Page Heading */}
                <div className='mb-6'>
                    <h1 className='text-3xl font-bold tracking-tight'>
                        Edit Job
                    </h1>

                    <p className='mt-2 text-sm text-slate-400'>
                        Update your job listing details below.
                    </p>
                </div>

                {/* Success and Error Messages */}
                {message && (
                    <div
                        className={`mb-5 rounded-lg border p-4 text-sm font-medium ${messageType === 'success'
                            ? 'border-green-700 bg-green-500/10 text-green-400'
                            : 'border-red-700 bg-red-500/10 text-red-400'
                            }`}
                    >
                        {message}
                    </div>
                )}

                <JobForm
                    formData={job}
                    setFormData={setJob}
                    onSubmit={handleSubmit}
                    submitText='Update Job'
                    updating={updating}
                />

            </div>
        </div>
    );
};

export default EditJob;
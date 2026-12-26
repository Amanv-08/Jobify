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

        setLoading(true);
        setJob(null);
        setMessage('');
        setMessageType('');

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
                setMessage(err.response?.data?.message || 'Failed to fetch job details.');
                setMessageType('error');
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
        return (
            <div className='min-h-screen bg-slate-950 flex justify-center items-center'>
                <div className='flex items-center gap-3 text-blue-400'>
                    <div className='w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin'></div>
                    <span className='font-medium'>Loading job details...</span>
                </div>
            </div>
        );
    };

    if (!job) {
        return (
            <div className='min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4'>
                <h2 className='text-2xl font-bold text-white mb-3'>
                    {message || 'Job Not Found'}
                </h2>

                <p className='text-slate-400'>
                    This job may have been removed or is no longer available.
                </p>
            </div>
        );
    };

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
                    loadingText='Updating...'
                    updating={updating}
                />

            </div>
        </div>
    );
};

export default EditJob;
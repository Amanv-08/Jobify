import { useState } from 'react';
import API from '../services/api';
import JobForm from '../components/job/JobForm';

function CreateJob() {

    const [loading, setLoading] = useState(false);
    const [messageType, setMessageType] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        company: '',
        description: '',
        location: '',
        employmentType: 'full-time',
        experienceLevel: 'fresher',
        salary: {
            min: '',
            max: ''
        },
        skills: ''
    });

    const [message, setMessage] = useState('');


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage('');
            setMessageType('');

            // Prepare job data before sending to backend
            const jobData = {
                ...formData,
                salary: {
                    min: Number(formData.salary.min),
                    max: Number(formData.salary.max)
                },
                skills: formData.skills
                    .split(',')
                    .map(skill => skill.trim())
                    .filter(skill => skill !== '')
            };

            // Create new job
            await API.post('/jobs', jobData);
            setMessageType('success');

            setMessage('Job posted successfully!');

            // Reset form after successful submission
            setFormData({
                title: '',
                company: '',
                description: '',
                location: '',
                employmentType: 'full-time',
                experienceLevel: 'fresher',
                salary: {
                    min: '',
                    max: ''
                },
                skills: ''
            });

        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Failed to post job.'
            );
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className='min-h-screen bg-slate-950 px-4 py-5 text-white'>

            <div className='mx-auto max-w-3xl'>

                {/* Page Heading */}
                <div className='mb-8'>

                    <p className='mb-2 text-sm font-semibold uppercase tracking-wider text-blue-400'>
                        Recruiter Dashboard
                    </p>

                    <h1 className='text-3xl font-bold'>
                        Post a New Job
                    </h1>

                    <p className='mt-2 text-slate-400'>
                        Find the right talent for your company.
                    </p>

                </div>

                {/* Success or error message */}
                {message && (
                    <div
                        className={`mb-4 rounded-lg border p-3 ${messageType === 'success'
                                ? 'border-green-700 bg-green-500/10 text-green-400'
                                : 'border-red-700 bg-red-500/10 text-red-400'
                            }`}
                    >
                        {message}
                    </div>
                )}

                {/* Reusable Job Form */}
                <JobForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={handleSubmit}
                    submitText='Post Job'
                    loadingText='Posting...'
                    updating={loading}
                />

            </div>
        </div>
    );
}

export default CreateJob;
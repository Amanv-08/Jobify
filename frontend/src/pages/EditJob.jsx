import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../services/api';


function EditJob() {

    const { id } = useParams();
    console.log(id);

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [skillsInput, setSkillsInput] = useState('');

    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [updating, setUpdating] = useState(false);

    useEffect(() => {

        const fetchJob = async () => {
            try {
                const resposne = await API.get(`/jobs/${id}`);

                setJob(resposne.data.job);
                setSkillsInput(resposne.data.job.skills.join(', '));

            } catch (err) {
                console.log('fetch job error', err);
            } finally {
                setLoading(false);
            }
        };

        fetchJob();

    }, [id]);

    const handleSubmit = async (evt) => {

        evt.preventDefault();

        setMessage('');
        setUpdating(true);

        try {
            const updatedData = {
                title: job.title,
                company: job.company,
                description: job.description,
                location: job.location,
                employmentType: job.employmentType,
                experienceLevel: job.experienceLevel,

                salary: {
                    min: Number(job.salary.min),
                    max: Number(job.salary.max)
                },

                skills: skillsInput
                    .split(',')
                    .map(skill => skill.trim())
                    .filter(skill => skill !== '')
            };

            const response = await API.put(`/jobs/${id}`, updatedData);

            setMessage(response.data.message || 'Job updated successfully!');
            setMessageType('success');

        } catch (err) {
            console.log('Update Job Error:', err);

            setMessage(
                err.response?.data?.message || 'Failed to update job. Please try again.'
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

                {/* Main Form Card */}
                <div className='rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl sm:p-8'>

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

                    <form
                        onSubmit={handleSubmit}
                        className='space-y-5'
                    >

                        {/* Job Title */}
                        <div>
                            <label className='mb-2 block text-sm font-medium text-slate-300'>
                                Job Title
                            </label>

                            <input
                                type='text'
                                value={job.title}
                                onChange={(evt) => setJob({ ...job, title: evt.target.value })}
                                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                placeholder='Enter job title'
                                required
                            />
                        </div>

                        {/* Company */}
                        <div>
                            <label className='mb-2 block text-sm font-medium text-slate-300'>
                                Company
                            </label>

                            <input
                                type='text'
                                value={job.company}
                                onChange={(evt) => setJob({ ...job, company: evt.target.value })}
                                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                placeholder='Enter company name'
                                required
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className='mb-2 block text-sm font-medium text-slate-300'>
                                Job Description
                            </label>

                            <textarea
                                rows='3'
                                value={job.description}
                                onChange={(evt) => setJob({ ...job, description: evt.target.value })}
                                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                placeholder='Describe the job role...'
                                required
                            />
                        </div>

                        {/* Location */}
                        <div>
                            <label className='mb-2 block text-sm font-medium text-slate-300'>
                                Location
                            </label>

                            <input
                                type='text'
                                value={job.location}
                                onChange={(evt) => setJob({ ...job, location: evt.target.value })}
                                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                placeholder='Enter job location'
                                required
                            />
                        </div>

                        {/* Employment & Experience */}
                        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>

                            <div>
                                <label className='mb-2 block text-sm font-medium text-slate-300'>
                                    Employment Type
                                </label>

                                <select
                                    value={job.employmentType}
                                    onChange={(evt) => setJob({ ...job, employmentType: evt.target.value })}
                                    className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                >
                                    <option value='full-time'>Full Time</option>
                                    <option value='part-time'>Part Time</option>
                                    <option value='internship'>Internship</option>
                                    <option value='contract'>Contract</option>
                                </select>
                            </div>

                            <div>
                                <label className='mb-2 block text-sm font-medium text-slate-300'>
                                    Experience Level
                                </label>

                                <select
                                    value={job.experienceLevel}
                                    onChange={(evt) => setJob({ ...job, experienceLevel: evt.target.value })}
                                    className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                >
                                    <option value='fresher'>Fresher</option>
                                    <option value='junior'>Junior</option>
                                    <option value='mid-level'>Mid Level</option>
                                    <option value='senior'>Senior</option>
                                </select>
                            </div>

                        </div>

                        {/* Salary */}
                        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>

                            <div>
                                <label className='mb-2 block text-sm font-medium text-slate-300'>
                                    Minimum Salary
                                </label>

                                <input
                                    type='number'
                                    value={job.salary?.min ?? ''}
                                    onChange={(evt) => setJob({
                                        ...job,
                                        salary: {
                                            ...job.salary,
                                            min: Number(evt.target.value)
                                        }
                                    })}
                                    className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                    placeholder='Minimum salary'
                                />
                            </div>

                            <div>
                                <label className='mb-2 block text-sm font-medium text-slate-300'>
                                    Maximum Salary
                                </label>

                                <input
                                    type='number'
                                    value={job.salary?.max ?? ''}
                                    onChange={(evt) => setJob({
                                        ...job,
                                        salary: {
                                            ...job.salary,
                                            max: Number(evt.target.value)
                                        }
                                    })}
                                    className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                    placeholder='Maximum salary'
                                />
                            </div>

                        </div>

                        {/* Skills */}
                        <div>
                            <label className='mb-2 block text-sm font-medium text-slate-300'>
                                Skills
                            </label>

                            <input
                                type='text'
                                value={skillsInput}
                                onChange={(evt) => setSkillsInput(evt.target.value)}
                                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500'
                                placeholder='React, Node.js, MongoDB'
                            />

                            <p className='mt-2 text-xs text-slate-500'>
                                Separate skills using commas.
                            </p>
                        </div>

                        {/* Update Button */}
                        <button
                            type='submit'
                            disabled={updating}
                            className='w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50'
                        >
                            {updating ? 'Updating...' : 'Update Job'}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditJob;
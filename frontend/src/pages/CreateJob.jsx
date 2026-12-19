import { useState } from 'react';
import API from '../services/api';

function CreateJob() {

    const [title, setTitle] = useState('');
    const [company, setCompany] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');

    const [employmentType, setEmploymentType] = useState('full-time');
    const [experienceLevel, setExperienceLevel] = useState('fresher');

    const [salaryMin, setSalaryMin] = useState('');
    const [salaryMax, setSalaryMax] = useState('');
    const [skills, setSkills] = useState('');

    const [message, setMessage] = useState('');

    const handleSubmit = async (evt) => {
        
        evt.preventDefault();
        setMessage('');

        try {
            const jobData = {
                title,
                company,
                description,
                location,
                employmentType,
                experienceLevel,
                salary: {
                    min: Number(salaryMin),
                    max: Number(salaryMax)
                },
                skills: skills.split(',').map(skill => skill.trim())
            };

            const response = await API.post('/jobs', jobData);

            console.log(response.data);
            setMessage('Job posted successfully!');

            setTitle('');
            setCompany('');
            setDescription('');
            setLocation('');
            setEmploymentType('full-time');
            setExperienceLevel('fresher');
            setSalaryMin('');
            setSalaryMax('');
            setSkills('');

        } catch (err) {
            console.log('Job Creation Error:', err);
            console.log(err.response?.data);
        }
    }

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

                {message && (
                    <p className='mb-4 rounded-lg border border-green-700 bg-green-500/10 p-3 text-green-400'>
                        {message}
                    </p>
                )}

                {/* Form Card */}
                <form
                    onSubmit={handleSubmit}
                    className='space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl sm:p-8'
                >

                    {/* Job Title */}
                    <div>
                        <label className='mb-2 block text-sm font-medium text-slate-300'>
                            Job Title
                        </label>

                        <input
                            type='text'
                            placeholder='e.g. Full Stack Developer'
                            value={title}
                            onChange={(evt) => setTitle(evt.target.value)}
                            required
                            className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                        />
                    </div>

                    {/* Company */}
                    <div>
                        <label className='mb-2 block text-sm font-medium text-slate-300'>
                            Company Name
                        </label>

                        <input
                            type='text'
                            placeholder='Enter company name'
                            value={company}
                            onChange={(evt) => setCompany(evt.target.value)}
                            required
                            className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className='mb-2 block text-sm font-medium text-slate-300'>
                            Job Description
                        </label>

                        <textarea
                            placeholder='Describe the job role and responsibilities...'
                            value={description}
                            onChange={(evt) => setDescription(evt.target.value)}
                            required
                            rows='3'
                            className='w-full resize-y rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                        />
                    </div>

                    {/* Location */}
                    <div>
                        <label className='mb-2 block text-sm font-medium text-slate-300'>
                            Location
                        </label>

                        <input
                            type='text'
                            placeholder='e.g. Lucknow, India'
                            value={location}
                            onChange={(evt) => setLocation(evt.target.value)}
                            required
                            className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                        />
                    </div>

                    {/* Employment & Experience */}
                    <div className='grid gap-5 sm:grid-cols-2'>

                        <div>
                            <label className='mb-2 block text-sm font-medium text-slate-300'>
                                Employment Type
                            </label>

                            <select
                                value={employmentType}
                                onChange={(evt) => setEmploymentType(evt.target.value)}
                                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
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
                                value={experienceLevel}
                                onChange={(evt) => setExperienceLevel(evt.target.value)}
                                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
                            >
                                <option value='fresher'>Fresher</option>
                                <option value='junior'>Junior</option>
                                <option value='mid-level'>Mid Level</option>
                                <option value='senior'>Senior</option>
                            </select>
                        </div>

                    </div>

                    {/* Salary */}
                    <div>
                        <label className='mb-2 block text-sm font-medium text-slate-300'>
                            Salary Range
                        </label>

                        <div className='grid gap-4 sm:grid-cols-2'>

                            <input
                                type='number'
                                placeholder='Minimum Salary'
                                value={salaryMin}
                                onChange={(evt) => setSalaryMin(evt.target.value)}
                                required
                                min='0'
                                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
                            />

                            <input
                                type='number'
                                placeholder='Maximum Salary'
                                value={salaryMax}
                                onChange={(evt) => setSalaryMax(evt.target.value)}
                                required
                                min='0'
                                className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
                            />

                        </div>
                    </div>

                    {/* Skills */}
                    <div>
                        <label className='mb-2 block text-sm font-medium text-slate-300'>
                            Required Skills
                        </label>

                        <input
                            type='text'
                            placeholder='React, Node.js, MongoDB'
                            value={skills}
                            onChange={(evt) => setSkills(evt.target.value)}
                            required
                            className='w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500'
                        />

                        <p className='mt-2 text-xs text-slate-500'>
                            Separate skills using commas.
                        </p>
                    </div>

                    {/* Submit Button */}
                    <button
                        type='submit'
                        className='w-full rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500 active:scale-[0.99]'
                    >
                        Post Job
                    </button>

                </form>
            </div>
        </div>
    );
};

export default CreateJob;

import { Link } from 'react-router-dom';

function JobCard({ job, savedJobs, applyingJobId, savingJobId, actionType, onApply, onSave, onUnsave }) {

    const isSaved = savedJobs.includes(job._id);

    return (
        <div className='bg-slate-900 border border-slate-700 rounded-xl p-6'>

            <h2 className='text-xl font-semibold text-white'>
                {job.title}
            </h2>

            <p className='text-blue-400 mt-2'>
                {job.company}
            </p>

            <p className='text-slate-400 mt-2'>
                {job.location}
            </p>

            <p className='text-slate-300 mt-2'>
                Experience: {job.experienceLevel}
            </p>

            <p className='text-slate-300 mt-2'>
                Employment: {job.employmentType}
            </p>

            <p className='text-slate-300 mt-2'>
                Salary: ₹{job.salary?.min} - ₹{job.salary?.max}
            </p>

            {/* Display job skills */}
            <div className='flex flex-wrap gap-2 mt-3'>
                {job.skills?.map((skill, index) => (
                    <span
                        key={index}
                        className='bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm'
                    >
                        {skill}
                    </span>
                ))}
            </div>

            {/* View job details */}
            <Link
                to={`/jobs/${job._id}`}
                className='mt-5 inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg'
            >
                View Details
            </Link>

            {/* Apply for job */}
            <button
                onClick={() => onApply(job._id)}
                disabled={applyingJobId === job._id}
                className='mt-5 ml-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white px-5 py-2 rounded-lg'
            >
                {applyingJobId === job._id ? 'Applying...' : 'Apply Now'}
            </button>

            {/* Save or unsave job */}
            <button
                onClick={() => isSaved ? onUnsave(job._id) : onSave(job._id)}
                disabled={savingJobId === job._id}
                className={`mt-5 mr-3 ml-3 text-white px-5 py-2 rounded-lg ${
                    isSaved
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-green-600 hover:bg-green-700'
                }`}
            >
                {savingJobId === job._id
                    ? actionType === 'save'
                        ? 'Saving...'
                        : 'Removing...'
                    : isSaved
                        ? 'Unsave Job'
                        : 'Save Job'
                }
            </button>
        </div>
    );
};

export default JobCard;
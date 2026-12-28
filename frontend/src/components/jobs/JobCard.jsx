
import { Link } from 'react-router-dom';

import { FaLocationDot, FaBriefcase, FaMoneyBillWave, FaClock } from 'react-icons/fa6';
import { FaEye, FaBookmark, FaRegBookmark, FaPaperPlane } from 'react-icons/fa';

function JobCard({ job, savedJobs, applyingJobId, savingJobId, actionType, onApply, onSave, onUnsave }) {

    const isSaved = savedJobs.includes(job._id);

    const isApplying = applyingJobId === job._id;
    const isSaving = savingJobId === job._id;

    return (
        <div className='bg-slate-900 border border-slate-700 rounded-xl p-6 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300 shadow-md hover:shadow-blue-500/10 flex flex-col h-full'>

            {/* Job Header */}
            <div className='border-b border-slate-700 pb-4'>

                <h2 className='text-xl font-bold text-white hover:text-blue-400 transition-colors line-clamp-2'>
                    {job.title}
                </h2>

                <p className='text-blue-400 font-medium mt-1'>
                    {job.company}
                </p>

                <p className='flex items-center gap-2 text-slate-400 text-sm font-medium mt-2'>
                    <FaLocationDot className='text-blue-400 text-base shrink-0' />
                    <span>{job.location}</span>
                </p>

            </div>

            {/* Job Information */}
            <div className='grid grid-cols-2 gap-3 mt-4'>

                {/* Experience */}
                <div className='bg-slate-800 rounded-lg p-3'>
                    <p className='flex items-center gap-2 text-slate-400 text-sm font-medium'>
                        <FaClock className='text-blue-400' />
                        Experience
                    </p>

                    <p className='text-white text-sm font-medium mt-1 ml-6'>
                        {job.experienceLevel}
                    </p>
                </div>

                {/* Employment Type */}
                <div className='bg-slate-800 rounded-lg p-3'>
                    <p className='flex items-center gap-2 text-slate-400 text-sm font-medium'>
                        <FaBriefcase className='text-blue-400' />
                        Employment
                    </p>

                    <p className='text-white text-sm font-medium mt-1 ml-6'>
                        {job.employmentType}
                    </p>
                </div>

                {/* Salary */}
                <div className='bg-slate-800 rounded-lg p-3 col-span-2 flex items-center justify-between gap-2'>

                    <p className='text-slate-400 text-sm flex items-center gap-2'>
                        <FaMoneyBillWave className='text-emerald-400' />
                        Salary Range
                    </p>

                    <p className='text-emerald-400 text-sm font-semibold whitespace-nowrap'>
                        ₹{job.salary?.min} - ₹{job.salary?.max}
                    </p>

                </div>

            </div>

            {/* Job Skills */}
            <div className='flex flex-wrap gap-2 mt-3'>

                {job.skills?.map((skill, index) => (
                    <span
                        key={`${skill}-${index}`}
                        className='bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-500/20 hover:border-blue-500/40 transition-all duration-200'
                    >
                        {skill}
                    </span>
                ))}

            </div>

            {/* Job Actions */}
            <div className='mt-auto pt-5'>

                {/* Details and Save Buttons */}
                <div className='flex gap-3'>

                    {/* View Details */}
                    <Link
                        to={`/jobs/${job._id}`}
                        className='flex-1 flex items-center justify-center gap-2 text-center bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-colors'
                    >
                        <FaEye />
                        Details
                    </Link>

                    {/* Save / Unsave */}
                    {(isSaved && onUnsave) || (!isSaved && onSave) ? (
                        <button
                            type='button'
                            onClick={() =>
                                isSaved ? onUnsave(job._id) : onSave(job._id)
                            }
                            disabled={isSaving}
                            aria-label={isSaved ? 'Unsave job' : 'Save job'}
                            className={`flex-1 px-3 py-2 flex items-center justify-center gap-2 rounded-lg text-white disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors ${isSaved
                                    ? 'bg-red-600 hover:bg-red-700'
                                    : 'bg-green-600 hover:bg-green-700'
                                }`}
                        >
                            {isSaving ? (
                                actionType === 'save' ? 'Saving...' : 'Removing...'
                            ) : (
                                <>
                                    {isSaved ? <FaBookmark /> : <FaRegBookmark />}
                                    {isSaved ? 'Unsave' : 'Save'}
                                </>
                            )}
                        </button>
                    ) : null}

                </div>

                {/* Apply Now */}
                <button
                    type='button'
                    onClick={() => onApply(job._id)}
                    disabled={isApplying}
                    className='w-full mt-3 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white px-5 py-2 rounded-lg transition-colors'
                >

                    {isApplying ? (
                        'Applying...'
                    ) : (
                        <>
                            <FaPaperPlane />
                            Apply Now
                        </>
                    )}

                </button>

            </div>

        </div>
    );
};

export default JobCard;
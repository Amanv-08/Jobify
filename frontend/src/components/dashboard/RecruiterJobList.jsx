
import { Link } from 'react-router-dom';

function RecruiterJobList({ jobs, handleViewApplicants, handleDeleteJob }) {

    return (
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
                                className='flex-1 rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700'
                            >
                                View Applicants
                            </button>

                            <Link
                                to={`/edit-job/${job._id}`}
                                className='flex-1 rounded-lg bg-emerald-600 py-3 text-center font-medium text-white transition hover:bg-emerald-700'
                            >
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
    );
}

export default RecruiterJobList;
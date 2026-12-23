
function ApplicantsList({ selectedJobId, applicants, applicantsLoading, handleUpdateStatus}) {

    if (!selectedJobId) return null;

    return (
        <div className='mt-12'>

            <div className='flex items-center justify-between mb-6'>
                <div>
                    <h2 className='text-2xl font-bold text-white'>
                        Job Applicants
                    </h2>

                    <p className='text-slate-400 mt-1'>
                        Manage candidates who applied for this job.
                    </p>
                </div>

                <span className='bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full text-sm'>
                    {applicants.length} Applicants
                </span>
            </div>

            {applicantsLoading ? (
                <p className='text-slate-400'>
                    Loading applicants...
                </p>
            ) : applicants.length === 0 ? (
                <p className='text-slate-400'>
                    No applicants found for this job.
                </p>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>

                    {applicants.map((application) => (
                        <div
                            key={application._id}
                            className='bg-slate-900 border border-slate-800 rounded-xl p-6'
                        >

                            {/* Applicant details */}
                            <div className='flex flex-col sm:flex-row sm:justify-between gap-4 mb-5'>

                                <div className='flex items-start gap-4 flex-1 min-w-0'>

                                    <div className='w-12 h-12 shrink-0 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-xl font-bold'>
                                        {application.applicant.name?.charAt(0).toUpperCase()}
                                    </div>

                                    <div className='min-w-0'>
                                        <h3 className='text-lg font-semibold text-white'>
                                            {application.applicant.name}
                                        </h3>

                                        <p className='text-sm text-slate-400 break-all'>
                                            {application.applicant.email}
                                        </p>

                                        <p className='text-sm text-slate-400 mt-1'>
                                            Phone: {application.applicant.phone || 'Not provided'}
                                        </p>
                                    </div>

                                </div>

                                {/* Resume and applied date */}
                                <div className='flex flex-col items-start sm:items-end gap-2'>

                                    <p className='text-xs text-slate-400'>
                                        Applied On: {
                                            new Date(application.createdAt).toLocaleDateString('en-IN')
                                        }
                                    </p>

                                    {application.applicant.resume ? (
                                        <a
                                            href={application.applicant.resume}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 transition'
                                        >
                                            View Resume
                                        </a>
                                    ) : (
                                        <span className='text-sm text-slate-500'>
                                            Resume not uploaded
                                        </span>
                                    )}

                                </div>

                            </div>

                            {/* Application status */}
                            <div className='border-t border-slate-800 pt-4'>

                                <div className='flex justify-between items-center gap-3 mb-3'>

                                    <label className='text-sm text-slate-400'>
                                        Application Status
                                    </label>

                                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize 
                                    ${application.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : application.status === 'shortlisted' ? 'bg-blue-500/20 text-blue-400' : application.status === 'accepted' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                        }`}>
                                        {application.status}
                                    </span>

                                </div>

                                <select
                                    value={application.status}
                                    onChange={(e) =>
                                        handleUpdateStatus(
                                            application._id,
                                            e.target.value
                                        )
                                    }
                                    className='w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-3 outline-none focus:border-blue-500'
                                >
                                    <option value='pending'>Pending</option>
                                    <option value='shortlisted'>Shortlisted</option>
                                    <option value='rejected'>Rejected</option>
                                    <option value='accepted'>Accepted</option>
                                </select>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default ApplicantsList;
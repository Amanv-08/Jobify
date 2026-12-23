
function DashboardStats({ stats }) {

    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10'>

            {/* Total Jobs */}
            <div className='bg-slate-900 border border-slate-800 rounded-2xl p-6'>
                <p className='text-slate-400 text-sm'>
                    Total Jobs
                </p>

                <h2 className='text-3xl font-bold text-white mt-3'>
                    {stats.totalJobs}
                </h2>

                <p className='text-blue-400 text-sm mt-2'>
                    Jobs posted by you
                </p>
            </div>

            {/* Total Applicants */}
            <div className='bg-slate-900 border border-slate-800 rounded-2xl p-6'>
                <p className='text-slate-400 text-sm'>
                    Total Applicants
                </p>

                <h2 className='text-3xl font-bold text-white mt-3'>
                    {stats.totalApplicants}
                </h2>

                <p className='text-green-400 text-sm mt-2'>
                    Candidates applied
                </p>
            </div>

            {/* Shortlisted Candidates */}
            <div className='bg-slate-900 border border-slate-800 rounded-2xl p-6'>
                <p className='text-slate-400 text-sm'>
                    Shortlisted Candidates
                </p>

                <h2 className='text-3xl font-bold text-white mt-3'>
                    {stats.statusStats.find(
                        (item) => item._id === 'shortlisted'
                    )?.count || 0}
                </h2>

                <p className='text-purple-400 text-sm mt-2'>
                    Candidates shortlisted
                </p>
            </div>

        </div>
    );
}

export default DashboardStats;
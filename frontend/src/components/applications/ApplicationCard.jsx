
import ApplicationTimeline from './ApplicationTimeline';

function ApplicationCard({ application }) {

    // Different colors for different application statuses
    const statusStyles = {
        pending: 'bg-yellow-500/20 text-yellow-400',
        shortlisted: 'bg-blue-500/20 text-blue-400',
        accepted: 'bg-green-500/20 text-green-400',
        rejected: 'bg-red-500/20 text-red-400',
    };

    return (
        <div className='bg-slate-900 border border-slate-800 rounded-xl p-6'>

            {/* Job details */}
            <div className='flex flex-col sm:flex-row sm:justify-between gap-4'>

                <div>
                    <h2 className='text-xl font-semibold text-white'>
                        {application.job?.title || 'Job Title'}
                    </h2>

                    <p className='text-slate-400 mt-1'>
                        {application.job?.company || 'Company not available'}
                    </p>

                    <p className='text-slate-400 text-sm mt-1'>
                        {application.job?.location || 'Location not available'}
                    </p>

                    <p className='text-slate-500 text-sm mt-2'>
                        {application.createdAt
                            ? new Date(application.createdAt).toLocaleDateString('en-IN')
                            : 'Date not available'
                        }
                    </p>
                </div>

                {/* Application status badge */}
                <div>
                    <span
                        className={`inline-block px-4 py-2 rounded-full text-sm font-medium capitalize ${statusStyles[application.status] ||
                            'bg-slate-700 text-white'
                            }`}
                    >
                        {application.status?.replace('-', ' ')}
                    </span>
                </div>

            </div>

            {/* Application progress timeline */}
            <ApplicationTimeline status={application.status} />

            {/* Rejected application message */}
            {application.status === 'rejected' && (
                <p className='mt-5 text-red-400 font-medium'>
                    Your application was rejected.
                </p>
            )}

        </div>
    );
};

export default ApplicationCard;
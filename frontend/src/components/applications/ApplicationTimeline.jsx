
function ApplicationTimeline({ status }) {

    // Application progress stages
    const statusSteps = [ 'pending', 'shortlisted', 'accepted' ];

    // Find current application progress
    const currentStep = statusSteps.indexOf(status);

    // Hide timeline for rejected or unknown statuses
    if (status === 'rejected' || currentStep === -1) {
        return null;
    }

    return (
        <div className='mt-8'>

            <div className='flex items-start'>

                {statusSteps.map((step, index) => (
                    <div
                        key={step}
                        className='flex-1 flex items-start'
                    >

                        {/* Circle and label */}
                        <div className='flex flex-col items-center'>

                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                                    index <= currentStep
                                        ? 'bg-green-500 text-white'
                                        : 'bg-slate-700 text-slate-400'
                                }`}
                            >
                                {index + 1}
                            </div>

                            <p className='text-xs sm:text-sm text-slate-300 mt-2 capitalize text-center'>
                                {step}
                            </p>

                        </div>

                        {/* Connecting line */}
                        {index !== statusSteps.length - 1 && (
                            <div
                                className={`h-1 flex-1 mt-4 ${
                                    index < currentStep ? 'bg-green-500' : 'bg-slate-700' }`}
                            />
                        )}

                    </div>
                ))}

            </div>

        </div>
    );
};

export default ApplicationTimeline;
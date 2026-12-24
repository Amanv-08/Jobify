
function JobInfo({ job }) {

    return (
        <>
            {/* Basic job information */}
            <h1 className='text-3xl font-bold text-white'>
                {job.title}
            </h1>

            <p className='text-blue-400 mt-3 text-xl'>
                {job.company}
            </p>

            <p className='text-slate-400 mt-3'>
                Location: {job.location}
            </p>

            <p className='text-slate-300 mt-3'>
                Employment: {job.employmentType}
            </p>

            <p className='text-slate-300 mt-3'>
                Experience: {job.experienceLevel}
            </p>

            <p className='text-slate-300 mt-3'>
                Salary: ₹{job.salary?.min} - ₹{job.salary?.max}
            </p>

            {/* Job description */}
            <div className='mt-6'>
                <h2 className='text-xl font-semibold text-white'>
                    Job Description
                </h2>

                <p className='text-slate-300 mt-3 whitespace-pre-line'>
                    {job.description}
                </p>
            </div>
        </>
    );
};

export default JobInfo;
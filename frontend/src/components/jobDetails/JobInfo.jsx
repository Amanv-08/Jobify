import { FaLocationDot, FaBriefcase, FaMoneyBillWave, FaClock } from 'react-icons/fa6';

function JobInfo({ job }) {

    return (
        <div>

            {/* Job Header */}
            <div className='border-b border-slate-700 pb-5'>

                <h1 className='text-2xl md:text-3xl font-bold text-white'>
                    {job.title}
                </h1>

                <p className='text-blue-400 font-semibold text-lg mt-2'>
                    {job.company}
                </p>

                <p className='flex items-center gap-2 text-slate-400 text-sm mt-3'>
                    <FaLocationDot className='text-blue-400' />
                    {job.location}
                </p>

            </div>

            {/* Job Overview */}
            <div className='mt-6'>

                <h2 className='text-xl font-semibold text-white mb-4'>
                    Job Overview
                </h2>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>

                    {/* Experience */}
                    <div className='bg-slate-800 rounded-xl p-4 border border-slate-700'>
                        <p className='flex items-center gap-2 text-slate-400 text-sm'>
                            <FaClock className='text-blue-400' />
                            Experience
                        </p>

                        <p className='text-white font-semibold mt-2 ml-5'>
                            {job.experienceLevel}
                        </p>
                    </div>

                    {/* Employment */}
                    <div className='bg-slate-800 rounded-xl p-4 border border-slate-700'>
                        <p className='flex items-center gap-2 text-slate-400 text-sm'>
                            <FaBriefcase className='text-blue-400' />
                            Employment
                        </p>

                        <p className='text-white font-semibold mt-2 ml-5'>
                            {job.employmentType}
                        </p>
                    </div>

                    {/* Salary */}
                    <div className='bg-slate-800 rounded-xl p-4 border border-slate-700'>
                        <p className='flex items-center gap-2 text-slate-400 text-sm'>
                            <FaMoneyBillWave className='text-emerald-400' />
                            Salary Range
                        </p>

                        <p className='text-emerald-400 font-semibold mt-2 ml-5'>
                            ₹{job.salary?.min} - ₹{job.salary?.max}
                        </p>
                    </div>

                </div>

            </div>

            {/* Job Description */}
            <div className='mt-8'>

                <h2 className='text-xl font-semibold text-white mb-4'>
                    Job Description
                </h2>

                <div className='bg-slate-800/60 border border-slate-700 rounded-xl p-5'>

                    <p className='text-slate-300 leading-7 whitespace-pre-line'>
                        {job.description}
                    </p>

                </div>

            </div>

        </div>
    );
};

export default JobInfo;
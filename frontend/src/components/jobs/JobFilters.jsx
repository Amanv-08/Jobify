
import { FaSearch, FaMapMarkerAlt, FaBriefcase, FaTimes } from 'react-icons/fa';

function JobFilters({ search, setSearch, location, setLocation, employmentType, setEmploymentType, onClearFilters, jobsCount }) {

    const hasActiveFilters = search || location || employmentType;

    return (
        <div>
            {/* Search jobs by title or company */}
            <div className='relative mb-5'>
                <div className='absolute inset-y-0 left-4 flex items-center pointer-events-none'>
                    <FaSearch className='text-slate-400 text-lg' />
                </div>

                <input
                    type='text'
                    placeholder='Search jobs by title, company or keywords...'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className='w-full rounded-xl border border-slate-700 bg-slate-900 py-4 pl-12 pr-12 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all'
                />

                {search && (
                    <button
                        type='button'
                        onClick={() => setSearch('')}
                        className='absolute inset-y-0 right-4 flex items-center text-slate-400 hover:text-white transition-colors'
                        aria-label='Clear search'
                    >
                        <FaTimes />
                    </button>
                )}
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-5'>

                {/* Location */}
                <div className='relative'>
                    <div className='absolute inset-y-0 left-4 flex items-center pointer-events-none'>
                        <FaMapMarkerAlt className='text-slate-400' />
                    </div>

                    <input
                        type='text'
                        placeholder='Enter city or location...'
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className='w-full rounded-xl border border-slate-700 bg-slate-900 py-3.5 pl-11 pr-4 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
                    />
                </div>

                {/* Employment Type */}
                <div className='relative'>
                    <div className='absolute inset-y-0 left-4 flex items-center pointer-events-none'>
                        <FaBriefcase className='text-slate-400' />
                    </div>

                    <select
                        value={employmentType}
                        onChange={(e) => setEmploymentType(e.target.value)}
                        className='w-full appearance-none rounded-xl border border-slate-700 bg-slate-900 py-3.5 pl-11 pr-10 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
                    >
                        <option value=''>All Employment Types</option>
                        <option value='full-time'>Full Time</option>
                        <option value='part-time'>Part Time</option>
                        <option value='internship'>Internship</option>
                        <option value='contract'>Contract</option>
                    </select>
                </div>

            </div>

            {/* Filter Actions and Job Count */}
            <div className='flex flex-wrap items-center justify-between gap-3 mb-5'>

                <button
                    onClick={onClearFilters}
                    disabled={!hasActiveFilters}
                    className='flex items-center gap-2 whitespace-nowrap text-red-400 hover:text-red-300 disabled:text-slate-600 disabled:cursor-not-allowed disabled:hover:text-slate-600 font-medium transition-colors'
                >
                    <FaTimes />
                    Clear Filters
                </button>

                <div className='flex items-center gap-2 whitespace-nowrap bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-lg'>
                    <FaBriefcase className='text-blue-400' />

                    <span className='text-white font-semibold'>
                        {jobsCount}
                    </span>

                    <span className='text-slate-400 text-sm'>
                        Jobs
                    </span>
                </div>

            </div>

        </div>
    );
};

export default JobFilters;
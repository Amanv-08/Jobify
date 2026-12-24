function JobFilters({ search, setSearch, location, setLocation, employmentType, setEmploymentType, onClearFilters }) {
    
    return (
        <div>
            {/* Search jobs by title or company */}
            <input
                type='text'
                placeholder='Search by job title or company...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className='w-full rounded-lg border border-slate-600 bg-slate-800 p-3 mb-5 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500'
            />

            {/* Filter jobs by location */}
            <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className='w-full rounded-lg border border-slate-600 bg-slate-800 p-3 mb-5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
            >
                <option value='' className='w-full rounded-lg border border-slate-600 bg-slate-800 p-3 mb-5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'>
                    All Locations
                </option>
                <option value='Lucknow' className='bg-slate-800 text-white'>Lucknow</option>
                <option value='Delhi' className='bg-slate-800 text-white'>Delhi</option>
                <option value='Mumbai' className='bg-slate-800 text-white'>Mumbai</option>
                <option value='Bangalore' className='bg-slate-800 text-white'>Bangalore</option>
                <option value='Remote' className='bg-slate-800 text-white'>Remote</option>
            </select>

            {/* Filter jobs by employment type */}
            <select
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value)}
                className='w-full rounded-lg border border-slate-600 bg-slate-800 p-3 mb-5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
            >
                <option value='' className='bg-slate-800 text-white'>All Employment Types</option>
                <option value='full-time' className='bg-slate-800 text-white'>Full Time</option>
                <option value='part-time' className='bg-slate-800 text-white'>Part Time</option>
                <option value='internship' className='bg-slate-800 text-white'>Internship</option>
                <option value='contract' className='bg-slate-800 text-white'>Contract</option>
            </select>

            {/* Clear all filters */}
            <button
                onClick={onClearFilters}
                className='bg-red-600 text-white px-5 py-2 rounded-lg mb-5'
            >
                Clear Filters
            </button>

        </div>
    );
};

export default JobFilters;
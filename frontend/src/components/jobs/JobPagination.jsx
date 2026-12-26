
function JobPagination({ page, totalPages, loading, setPage }) {

    // Hide pagination if there is only one page
    if (totalPages <= 1) {
        return null;
    }

    return (
        <div className='flex justify-center items-center gap-5 mt-10 mb-6'>

            {/* Previous Page Button */}
            <button
                onClick={() => setPage(prevPage => prevPage - 1)}
                disabled={page === 1 || loading}
                className='flex items-center gap-2 bg-slate-800 border border-slate-700 hover:bg-blue-600 hover:border-blue-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200'
            >
                <span>←</span>
                Previous
            </button>

            {/* Current Page Information */}
            <div className='flex items-center gap-2 text-sm'>
                <span className='bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md shadow-blue-500/20'>
                    {page}
                </span>

                <span className='text-slate-400'>
                    of
                </span>

                <span className='text-white font-semibold'>
                    {totalPages}
                </span>
            </div>

            {/* Next Page Button */}
            <button
                onClick={() => setPage(prevPage => prevPage + 1)}
                disabled={page === totalPages || loading}
                className='flex items-center gap-2 bg-slate-800 border border-slate-700 hover:bg-blue-600 hover:border-blue-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200'
            >
                Next
                <span>→</span>
            </button>

        </div>
    );
};

export default JobPagination;
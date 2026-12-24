
function JobPagination( { page, totalPages, loading, setPage} ) {

    // Hide pagination if there is only one page
    if (totalPages <= 1) {
        return null;
    }

    return (
        <div className='flex justify-center items-center gap-4 mt-8'>
            {/* Previous Page Button */}
            <button
                onClick={() => setPage(prevPage => prevPage - 1)}
                disabled={page === 1 || loading}
                className='bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white px-5 py-2 rounded-lg'
            >
                Previous
            </button>

            {/* Current Page Information */}
            <span className='text-white font-medium'>
                Page {page} of {totalPages}
            </span>

            {/* Next Page Button */}
            <button
                onClick={() => setPage(prevPage => prevPage + 1)}
                disabled={page === totalPages || loading}
                className='bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white px-5 py-2 rounded-lg'
            >
                Next
            </button>
        </div>
    );
};

export default JobPagination;
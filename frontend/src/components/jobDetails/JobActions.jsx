
import { Link } from 'react-router-dom';

function JobActions({ onApply, onSave, applying, saving, isSaved, message }) {

    return (
        <>
            {/* Success or error message */}
            {message && (
                <p className='mt-5 text-blue-400'>
                    {message}
                </p>
            )}

            {/* Apply button */}
            <button
                onClick={onApply}
                disabled={applying}
                className='mt-6 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white px-6 py-3 rounded-lg'
            >
                {applying ? 'Applying...' : 'Apply Now'}
            </button>

            {/* Save / Unsave button */}
            <button
                onClick={onSave}
                disabled={saving}
                className={`mt-6 ml-3 text-white px-6 py-3 rounded-lg disabled:bg-slate-600 ${
                    isSaved
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-blue-600 hover:bg-blue-700'
                }`}
            >
                {saving
                    ? 'Please wait...'
                    : isSaved
                        ? 'Unsave Job'
                        : 'Save Job'}
            </button>

            {/* Back to jobs */}
            <Link
                to='/jobs'
                className='ml-3 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg inline-block'
            >
                Back to Jobs
            </Link>
        </>
    );
};

export default JobActions;
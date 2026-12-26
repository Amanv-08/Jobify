
import { Link } from 'react-router-dom';

import { FaPaperPlane, FaBookmark, FaRegBookmark } from 'react-icons/fa';

function JobActions({ onApply, onSave, applying, saving, isSaved, message }) {

    return (
        <div className='mt-8 pt-6 border-t border-slate-700'>

            {message && (
                <div className='mb-5 px-5 py-3 rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400 font-medium'>
                    {message}
                </div>
            )}

            {/* Action Buttons */}
            <div className='grid grid-cols-2 lg:grid-cols-3 gap-3'>

                {/* Save / Unsave Button */}
                <button
                    type='button'
                    onClick={onSave}
                    disabled={saving}
                    className={`w-full flex items-center justify-center gap-2 text-white px-4 py-3 rounded-xl font-medium transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed ${isSaved
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-green-600 hover:bg-green-700'
                        }`}
                >
                    {saving ? 'Please wait...' : (
                        <>
                            {isSaved ? <FaBookmark /> : <FaRegBookmark />}
                            {isSaved ? 'Unsave Job' : 'Save Job'}
                        </>
                    )}
                </button>

                {/* Back Button */}
                <Link
                    to='/jobs'
                    className='w-full flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 rounded-xl font-medium transition-all duration-300'
                >
                    Back to Jobs
                </Link>

                {/* Apply Button */}
                <button
                    type='button'
                    onClick={onApply}
                    disabled={applying}
                    className='col-span-2 lg:col-span-1 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white px-7 py-3 rounded-xl font-medium transition-all duration-300'
                >
                    {applying ? 'Applying...' : (
                        <>
                            <FaPaperPlane />
                            Apply Now
                        </>
                    )}
                </button>

            </div>

        </div>
    );
};

export default JobActions;
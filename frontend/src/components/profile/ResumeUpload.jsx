
function ResumeUpload({ resume, setResume, onUpload, uploading = false, resumeUrl }) {

    // Validate selected resume
    const handleFileChange = (e) => {

        const file = e.target.files[0];

        if (!file) {
            setResume(null);
            return;
        }

        // Allow only PDF files
        if (
            file.type !== 'application/pdf' &&
            !file.name.toLowerCase().endsWith('.pdf')
        ) {
            alert('Please select a PDF file.');
            e.target.value = '';
            setResume(null);
            return;
        }

        // Maximum file size: 5 MB
        if (file.size > 5 * 1024 * 1024) {
            alert('Resume size should not exceed 5 MB.');
            e.target.value = '';
            setResume(null);
            return;
        }

        setResume(file);
    };

    return (
        <div className='bg-slate-800 p-6 rounded-xl'>

            <h2 className='text-xl font-bold text-white mb-4'>
                Upload Resume
            </h2>

            {/* Resume PDF selection */}
            <input
                type='file'
                accept='.pdf,application/pdf'
                onChange={handleFileChange}
                disabled={uploading}
                className='w-full text-slate-300 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 disabled:opacity-50'
            />

            {/* Upload button */}
            <button
                type='button'
                onClick={onUpload}
                disabled={!resume || uploading}
                className='mt-4 w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition'
            >
                {uploading ? 'Uploading...' : 'Upload Resume'}
            </button>

            {/* Selected file */}
            {resume && (
                <p className='text-slate-400 text-sm mt-3 break-all'>
                    Selected: {resume.name}
                </p>
            )}

            {/* View uploaded resume */}
            {resumeUrl && (
                <a
                    href={resumeUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='mt-4 block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition'
                >
                    View Resume
                </a>
            )}

            <p className='text-slate-500 text-xs mt-2'>
                Only PDF files are allowed. Maximum size: 5 MB.
            </p>

        </div>
    );
};

export default ResumeUpload;
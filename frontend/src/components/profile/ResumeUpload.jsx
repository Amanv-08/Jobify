function ResumeUpload({ resume, setResume, onUpload }) {

    return (
        <div className='bg-slate-800 p-6 rounded-xl'>

            <h2 className='text-xl font-bold text-white mb-4'>
                Upload Resume
            </h2>

            {/* Resume PDF selection */}
            <input
                type='file'
                accept='.pdf'
                onChange={(e) => setResume(e.target.files[0])}
                className='w-full text-slate-300 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700'
            />

            {/* Upload button */}
            <button
                type='button'
                onClick={onUpload}
                className='mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg'
            >
                Upload Resume
            </button>

            {resume && (
                <p className='text-slate-400 text-sm mt-3'>
                    Selected: {resume.name}
                </p>
            )}

        </div>
    );
};

export default ResumeUpload;
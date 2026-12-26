function JobForm({ formData, setFormData, onSubmit, submitText, loadingText = 'Please wait...', updating = false }) {

    // Update a specific field in the form data
    const handleChange = (field, value) => {
        setFormData({
            ...formData,
            [field]: value
        });
    };

    // Update nested salary fields
    const handleSalaryChange = (field, value) => {
        setFormData({
            ...formData,
            salary: {
                ...formData.salary,
                [field]: value
            }
        });
    };

    // Common input styling
    const inputStyle = 'w-full box-border p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-blue-500';

    // Common label styling
    const labelStyle = 'block text-white text-sm font-medium mb-2';

    return (
        <form
            onSubmit={onSubmit}
            className='w-full max-w-5xl mx-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl sm:p-8'
        >

            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>

                {/* Job title */}
                <div>
                    <label className={labelStyle}>Job Title</label>
                    <input
                        type='text'
                        placeholder='e.g. Frontend Developer'
                        value={formData.title || ''}
                        onChange={(e) => handleChange('title', e.target.value)}
                        required
                        className={inputStyle}
                    />
                </div>

                {/* Company */}
                <div>
                    <label className={labelStyle}>Company</label>
                    <input
                        type='text'
                        placeholder='e.g. Google'
                        value={formData.company || ''}
                        onChange={(e) => handleChange('company', e.target.value)}
                        required
                        className={inputStyle}
                    />
                </div>

                {/* Employment type */}
                <div>
                    <label className={labelStyle}>Employment Type</label>
                    <select
                        value={formData.employmentType || 'full-time'}
                        onChange={(e) => handleChange('employmentType', e.target.value)}
                        className={inputStyle}
                    >
                        <option value='full-time'>Full Time</option>
                        <option value='part-time'>Part Time</option>
                        <option value='contract'>Contract</option>
                        <option value='internship'>Internship</option>
                    </select>
                </div>

                {/* Experience level */}
                <div>
                    <label className={labelStyle}>Experience Level</label>
                    <select
                        value={formData.experienceLevel || 'fresher'}
                        onChange={(e) => handleChange('experienceLevel', e.target.value)}
                        className={inputStyle}
                    >
                        <option value='fresher'>Fresher</option>
                        <option value='entry'>Entry Level</option>
                        <option value='mid'>Mid Level</option>
                        <option value='senior'>Senior Level</option>
                    </select>
                </div>

                {/* Location */}
                <div>
                    <label className={labelStyle}>Location</label>
                    <input
                        type='text'
                        placeholder='e.g. Lucknow, India'
                        value={formData.location || ''}
                        onChange={(e) => handleChange('location', e.target.value)}
                        required
                        className={inputStyle}
                    />
                </div>

                {/* Salary range */}
                <div className='grid grid-cols-2 gap-3'>

                    <div className='min-w-0'>
                        <label className={labelStyle}>Minimum Salary</label>
                        <input
                            type='number'
                            min='0'
                            step='any'
                            placeholder='300000'
                            value={formData.salary?.min ?? ''}
                            onChange={(e) => handleSalaryChange('min', e.target.value)}
                            className={inputStyle}
                        />
                    </div>

                    <div className='min-w-0'>
                        <label className={labelStyle}>Maximum Salary</label>
                        <input
                            type='number'
                            min='0'
                            step='any'
                            placeholder='600000'
                            value={formData.salary?.max ?? ''}
                            onChange={(e) => handleSalaryChange('max', e.target.value)}
                            className={inputStyle}
                        />
                    </div>

                </div>

                {/* Description */}
                <div className='md:col-span-2'>
                    <label className={labelStyle}>Description</label>
                    <textarea
                        placeholder='Describe the job responsibilities and requirements...'
                        value={formData.description || ''}
                        onChange={(e) => handleChange('description', e.target.value)}
                        required
                        rows='3'
                        className={`${inputStyle} resize-y`}
                    />
                </div>

                {/* Skills */}
                <div className='md:col-span-2'>
                    <label className={labelStyle}>Skills</label>
                    <input
                        type='text'
                        placeholder='e.g. React, Node.js, MongoDB'
                        value={
                            Array.isArray(formData.skills) ? formData.skills.join(', ') : formData.skills || ''
                        }
                        onChange={(e) => handleChange('skills', e.target.value)}
                        className={inputStyle}
                    />

                    <p className='text-xs text-slate-400 mt-2'>
                        Separate multiple skills using commas.
                    </p>
                </div>

            </div>

            {/* Submit button */}
            <button
                type='submit'
                disabled={updating}
                className='w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold p-3 rounded-lg transition'
            >
                {updating ? loadingText : submitText}
            </button>

        </form>
    );

};

export default JobForm;
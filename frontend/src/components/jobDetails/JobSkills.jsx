function JobSkills({ skills }) {

    return (
        <div className='mt-8'>

            <h2 className='text-xl font-semibold text-white mb-4'>
                Required Skills
            </h2>

            <div className='flex flex-wrap gap-2'>

                {skills?.length > 0 ? (
                    skills.map((skill, index) => (
                        <span
                            key={`${skill}-${index}`}
                            className='bg-blue-500/10 text-blue-400 border border-blue-500/20 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-500/20 hover:border-blue-500/40 transition-all duration-200'
                        >
                            {skill}
                        </span>
                    ))
                ) : (
                    <p className='text-slate-400 text-sm'>
                        No specific skills listed.
                    </p>
                )}

            </div>

        </div>
    );
};

export default JobSkills;
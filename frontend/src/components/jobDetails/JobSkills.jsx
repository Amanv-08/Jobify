
function JobSkills({ skills }) {

    return (
        <div className='mt-6'>

            {/* Skills heading */}
            <h2 className='text-xl font-semibold text-white'>
                Required Skills
            </h2>

            {/* Display all skills */}
            <div className='flex flex-wrap gap-2 mt-3'>

                {skills?.map((skill, index) => (
                    <span
                        key={index}
                        className='bg-slate-800 text-blue-400 px-3 py-2 rounded-lg'
                    >
                        {skill}
                    </span>
                ))}

            </div>

        </div>
    );
};

export default JobSkills;
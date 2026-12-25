function AuthHeader({ title, description }) {

    return (
        // Authentication page heading
        <div className='mb-8 text-center'>

            <h1 className='text-3xl font-bold text-blue-400'>
                Jobify
            </h1>

            <h2 className='mt-4 text-2xl font-semibold text-white'>
                {title}
            </h2>

            <p className='mt-2 text-sm text-slate-400'>
                {description}
            </p>

        </div>
    );
};

export default AuthHeader;
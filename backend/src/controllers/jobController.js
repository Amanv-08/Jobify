import Job from '../models/job.js';

const createJob = async (req, res) => {
    try {
        const { title, company, description, location, employmentType, salary, skills, experienceLevel } = req.body;
        const createdBy = req.user.id;

        const job = await Job.create(
            {
                title,
                company,
                description,
                location,
                employmentType,
                salary,
                skills,
                experienceLevel,
                createdBy,
            }
        );

        return res.status(201).json({
            success: true,
            message: 'Job created successfully',
            job,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

export { createJob }
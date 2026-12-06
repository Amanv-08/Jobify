import Application from '../models/application.js';

import Job from '../models/job.js'

const applyForJob = async (req, res) => {
    try {
        const { jobId } = req.params;
        const job = await Job.findOne({
            _id: jobId,
            status: 'open',
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'job not found',
            });
        };

        const existingApplication = await Application.findOne({
            job: jobId,
            applicant: req.user.id,
        });

        if (existingApplication) {
            return res.status(409).json({
                success: false,
                message: 'You have already applied for this job',
            });
        };

        const application = await Application.create({
            job: jobId,
            applicant: req.user.id,
        });

        return res.status(201).json({
            success: true,
            message: 'Applied Successfully',
            application,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

export { applyForJob };
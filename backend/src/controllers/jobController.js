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

const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ status: 'open' })
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 });
        if (jobs.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'no jobs found',
            })
        };

        res.status(200).json({
            jobs: jobs
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const getSingleJob = async (req, res) => {
    try {
        const { id } = req.params;

        const searchedJob = await Job.findById(id);

        if (!searchedJob) {
            return res.status(404).json({
                success: false,
                message: 'Job not found',
            });
        };

        return res.status(200).json({
            success: true,
            job: searchedJob,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const jobUpdate = async (req, res) => {
    try {
        const id = req.params.id;

        const updatedData = req.body;

        const job = await Job.findByIdAndUpdate(
            {
                _id: id,
                createdBy: req.user.id,
            },
            updatedData,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job Not found',
            });
        };

        return res.status(200).json({
            success: true,
            message: 'Updated Successfully',
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const deleteJob = async (req, res) => {
    try {
        const id = req.params.id;

        const job = await Job.findOneAndDelete({
            _id: id,
            createdBy: req.user.id,
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        };

        return res.status(200).json({
            success: true,
            messsage: 'job deleted successfully',
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const getRecruiterJobs = async (req, res) => {
    try {
        const jobs = await Job.find({
            createdBy: req.user.id,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalJobs: jobs.length,
            jobs,
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

export { createJob, getAllJobs, getSingleJob, jobUpdate, deleteJob, getRecruiterJobs };
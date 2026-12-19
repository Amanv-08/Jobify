import Job from '../models/job.js';
import User from '../models/user.js';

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
        const { location, employmentType, experienceLevel, search } = req.query;

        /* Get pagination values; use defaults only when parameters are missing */
        const page = req.query.page === undefined ? 1 : Number(req.query.page);
        const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

        /* Validate pagination parameters before database queries */
        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 50
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid pagination parameters. Page must be at least 1 and limit must be between 1 and 50.',
            });
        };
        /* Calculate how many jobs should be skipped */
        const skip = (page - 1) * limit;

        const filter = {
            status: 'open',
        };

        /* Search jobs by title or company name */
        if (search) {
            filter.$or = [
                {
                    title: {
                        $regex: search,
                        $options: 'i',
                    },
                },
                {
                    company: {
                        $regex: search,
                        $options: 'i',
                    },
                },
            ];
        };

        if (location) {
            filter.location = location;
        };

        if (employmentType) {
            filter.employmentType = employmentType;
        };

        if (experienceLevel) {
            filter.experienceLevel = experienceLevel;
        };

        const jobs = await Job.find(filter) /* Fetch filtered jobs with recruiter details and pagination */
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const totalJobs = await Job.countDocuments(filter); /* Count all jobs matching the same filters */

        const totalPages = Math.ceil(totalJobs / limit); /* Calculate total number of pages */

        return res.status(200).json({
            success: true,
            totalJobs,
            currentPage: page,
            totalPages,
            limit,
            jobs,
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

        const job = await Job.findOneAndUpdate(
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
            job,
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

const saveJob = async (req, res) => {
    try {
        const { jobId } = req.params;

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found',
            });
        };

        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                $addToSet: { savedJobs: jobId },
            },
            {
                returnDocument: 'after',
            }
        );

        return res.status(200).json({
            success: true,
            message: 'Job saved Successfully',
            savedJobs: user.savedJobs,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const getSavedJobs = async (req, res) => {
    try {

        const user = await User.findById(req.user.id).populate('savedJobs').sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalSavedJobs: user.savedJobs.length,
            savedJob: user.savedJobs,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const unsaveJob = async (req, res) => {
    try {
        const { jobId } = req.params;

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found',
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                $pull: { savedJobs: jobId },
            },
            {
                returnDocument: 'after',
            }
        );

        return res.status(200).json({
            success: true,
            message: 'Job removed from saved jobs',
            savedJobs: user.savedJobs,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

export { createJob, getAllJobs, getSingleJob, jobUpdate, deleteJob, getRecruiterJobs, saveJob, getSavedJobs, unsaveJob };
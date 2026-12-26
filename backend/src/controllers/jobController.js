import Job from '../models/job.js';
import User from '../models/user.js';
import mongoose from 'mongoose';

const createJob = async (req, res, next) => {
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
        next(err);
    }
};

const getAllJobs = async (req, res, next) => {
    try {
        const { location, employmentType, experienceLevel } = req.query;

        /* Escape special regex characters */
        const search = req.query.search
            ? req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
            : '';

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
            const escapedLocation = location.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

            filter.location = {
                $regex: escapedLocation,
                $options: 'i',
            };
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
        next(err);
    }
};

const getSingleJob = async (req, res, next) => {
    try {
        const { id } = req.params;

        /* Check whether ID is a valid MongoDB ObjectId */
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid job ID',
            });
        };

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
        next(err);
    }
};

const jobUpdate = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid job ID',
            });
        };

        /* Only these fields are allowed to be updated */
        const allowedFields = [
            'title',
            'company',
            'description',
            'location',
            'employmentType',
            'salary',
            'skills',
            'experienceLevel',
        ];

        const updatedData = {};

        /* Copy only allowed fields from request body */
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updatedData[field] = req.body[field];
            }
        });

        /* Don't allow an empty update request */
        if (Object.keys(updatedData).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No valid fields provided for update',
            });
        }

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
        next(err);
    }
};

const deleteJob = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid job ID',
            });
        }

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
            message: 'Job deleted successfully',
        });

    } catch (err) {
        next(err);
    }
};

const getRecruiterJobs = async (req, res, next) => {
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
        next(err);
    }
};

const saveJob = async (req, res, next) => {
    try {
        const { jobId } = req.params;

        /* Check whether ID is a valid MongoDB ObjectId */
        if (!mongoose.Types.ObjectId.isValid(jobId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid job ID',
            });
        };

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
                new: true,
            }
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Job saved Successfully',
            savedJobs: user.savedJobs,
        });

    } catch (err) {
        next(err);
    }
};

const getSavedJobs = async (req, res, next) => {
    try {

        const user = await User.findById(req.user.id).populate({
            path: 'savedJobs',
            options: {
                sort: { createdAt: -1 },
            },
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        return res.status(200).json({
            success: true,
            totalSavedJobs: user.savedJobs.length,
            savedJob: user.savedJobs,
        });

    } catch (err) {
        next(err);
    }
};

const unsaveJob = async (req, res, next) => {
    try {
        const { jobId } = req.params;

        /* Check whether ID is a valid MongoDB ObjectId */
        if (!mongoose.Types.ObjectId.isValid(jobId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid job ID',
            });
        };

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

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Job removed from saved jobs',
            savedJobs: user.savedJobs,
        });

    } catch (err) {
        next(err);
    }
};

export { createJob, getAllJobs, getSingleJob, jobUpdate, deleteJob, getRecruiterJobs, saveJob, getSavedJobs, unsaveJob };
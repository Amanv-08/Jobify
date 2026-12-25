import Application from '../models/application.js';
import Notification from '../models/notification.js';
import mongoose from 'mongoose';

import Job from '../models/job.js'

const applyForJob = async (req, res, next) => {
    try {
        const { jobId } = req.params;

        /* Validate MongoDB ObjectId */
        if (!mongoose.Types.ObjectId.isValid(jobId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid job ID',
            });
        }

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
        /* Handle duplicate application error */
        if (err.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'You have already applied for this job',
            });
        }
        /* Forward all other errors to global error middleware */
        next(err);
    }
};

const getMyApplications = async (req, res, next) => {
    try {
        const applications = await Application.find({
            applicant: req.user.id,
        }).populate('job').sort({ createdAt: -1 });

        /* Remove applications whose jobs no longer exist */
        const validApplications = applications.filter(
            (application) => application.job !== null
        );

        if (applications.length === 0) {
            return res.status(200).json({
                success: true,
                totalApplications: 0,
                applications: [],
            });
        };

        return res.status(200).json({
            success: true,
            totalApplications: validApplications.length,
            message: 'your job applications',
            applications: validApplications,
        });

    } catch (err) {
        next(err);
    }
};

const getApplicantsForJob = async (req, res, next) => {
    try {
        const jobId = req.params.jobId;

        /* Validate MongoDB ObjectId */
        if (!mongoose.Types.ObjectId.isValid(jobId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid job ID',
            });
        }

        const job = await Job.findOne({
            _id: jobId,
            createdBy: req.user.id,
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found',
            });
        };

        const applicants = await Application.find({
            job: jobId,
        }).populate('applicant', 'name email phone resume').sort({ createdAt: -1 });


        if (applicants.length === 0) {
            return res.status(200).json({
                success: true,
                totalApplications: 0,
                applicants: [],
                message: 'No applicants applied for job',
            });
        };

        return res.status(200).json({
            success: true,
            totalApplications: applicants.length,
            job,
            applicants,
        });

    } catch (err) {
        next(err);
    }
};

const updateApplicationStatus = async (req, res, next) => {
    try {
        const applicationId = req.params.applicationId;

        /* Validate MongoDB ObjectId */
        if (!mongoose.Types.ObjectId.isValid(applicationId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid application ID',
            });
        }
        const { status } = req.body;

        const application = await Application.findById(applicationId).populate('job');

        if (!application) {
            return res.status(404).json({
                success: false,
                message: 'No application exists',
            });
        };

        if (application.job.createdBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'You are not authorized to update this application',
            });
        };

        const allowedStatus = ['pending', 'shortlisted', 'rejected', 'accepted'];

        if (typeof status !== 'string' || !allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid application status',
            });
        }

        const updatedApplication = await Application.findOneAndUpdate({
            _id: applicationId,
            job: application.job._id,
        },
            { status },
            {
                new: true,
                runValidators: true,
            }
        );

        /* Create notification only when status actually changes */
        if (application.status !== status) {
            try {
                await Notification.create({
                    recipient: application.applicant,
                    message: `Your application status has been updated to ${status}.`,
                    application: application._id,
                });
            } catch (notificationError) {
                console.error(
                    'Notification creation failed:',
                    notificationError.message
                );
            }
        };

        return res.status(200).json({
            success: true,
            message: 'Updated successfully',
            updatedApplication,
        });

    } catch (err) {
        next(err);
    }
};

const getRecruiterStats = async (req, res, next) => {
    try {
        // Find all jobs created by the logged-in recruiter
        const jobs = await Job.find({
            createdBy: req.user.id,
        }).select('_id');

        // Get all job IDs
        const jobIds = jobs.map((job) => job._id);

        // Get total applications for recruiter's jobs
        const totalApplicants = await Application.countDocuments({
            job: { $in: jobIds },
        });

        // Count applications according to their status
        const statusStats = await Application.aggregate([
            {
                $match: {
                    job: { $in: jobIds },
                },
            },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                },
            },
        ]);

        // Get monthly application statistics
        const monthlyStats = await Application.aggregate([
            {
                $match: {
                    job: { $in: jobIds },
                },
            },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' },
                    },
                    totalApplications: { $sum: 1 },
                },
            },
            {
                $sort: {
                    '_id.year': 1,
                    '_id.month': 1,
                },
            },
        ]);

        return res.status(200).json({
            success: true,
            totalJobs: jobs.length,
            totalApplicants,
            statusStats,
            monthlyStats,
        });

    } catch (err) {
        next(err);
    }
};

const getMyNotifications = async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = 10;

        if (!Number.isInteger(page) || page < 1) {
            return res.status(400).json({
                success: false,
                message: 'Invalid page number',
            });
        };

        const skip = (page - 1) * limit;

        const notifications = await Notification.find({
            recipient: req.user.id,
        }).sort({ createdAt: -1 }).skip(skip).limit(limit);

        const totalNotifications = await Notification.countDocuments({
            recipient: req.user.id,
        });

        return res.status(200).json({
            success: true,
            totalNotifications,
            currentPage: page,
            totalPages: Math.ceil(totalNotifications / limit),
            notifications,
        });

    } catch (err) {
        next(err);
    }
};

const markNotificationAsRead = async (req, res, next) => {
    try {
        const notificationId = req.params.notificationId;

        /* Validate MongoDB ObjectId */
        if (!mongoose.Types.ObjectId.isValid(notificationId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid notification ID',
            });
        };

        // Find notification belonging to logged-in user
        const notification = await Notification.findOneAndUpdate(
            {
                _id: notificationId,
                recipient: req.user.id,
            },
            {
                isRead: true,
            },
            {
                new: true,
            }
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Notification marked as read',
            notification,
        });

    } catch (err) {
        next(err);
    }
};

export { applyForJob, getMyApplications, getApplicantsForJob, updateApplicationStatus, getRecruiterStats, getMyNotifications, markNotificationAsRead };
import Application from '../models/application.js';
import Notification from '../models/notification.js';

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

const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            applicant: req.user.id,
        }).populate('job').sort({ createdAt: -1 });

        if (applications.length === 0) {
            return res.status(200).json({
                success: true,
                totalApplications: 0,
                applications: [],
            });
        };

        return res.status(200).json({
            success: true,
            totalApplications: applications.length,
            message: 'your job applications',
            applications,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const getApplicantsForJob = async (req, res) => {
    try {
        const jobId = req.params.jobId;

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
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const updateApplicationStatus = async (req, res) => {
    try {
        const applicationId = req.params.applicationId;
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

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid application status',
            });
        };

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

        // Create notification for the applicant
        await Notification.create({
            recipient: application.applicant,
            message: `Your application status has been updated to ${status}.`,
            application: application._id
        });

        return res.status(200).json({
            success: true,
            message: 'Updated successfully',
            updatedApplication,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const getRecruiterStats = async (req, res) => {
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
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const getMyNotifications = async (req, res) => {
    try {
        // Find notifications of logged-in user
        const notifications = await Notification.find({
            recipient: req.user.id,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalNotifications: notifications.length,
            notifications,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};


const markNotificationAsRead = async (req, res) => {
    try {
        const notificationId = req.params.notificationId;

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
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

export { applyForJob, getMyApplications, getApplicantsForJob, updateApplicationStatus, getRecruiterStats, getMyNotifications, markNotificationAsRead };
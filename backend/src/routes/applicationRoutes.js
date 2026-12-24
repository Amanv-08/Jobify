import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';
import { applyForJob, getApplicantsForJob, getMyApplications, getMyNotifications, getRecruiterStats, markNotificationAsRead, updateApplicationStatus } from '../controllers/applicationController.js';

const router = express.Router();

router.post(
    '/:jobId/apply',
    authMiddleware,
    authorizeRoles('seeker'),
    applyForJob
);

router.get(
    '/my-applications',
    authMiddleware,
    authorizeRoles('seeker'),
    getMyApplications
);

router.get(
    '/:jobId/applicants',
    authMiddleware,
    authorizeRoles('recruiter'),
    getApplicantsForJob
);

router.put(
    '/:applicationId/status',
    authMiddleware,
    authorizeRoles('recruiter'),
    updateApplicationStatus
);

router.get('/recruiter/stats',
    authMiddleware,
    authorizeRoles('recruiter'), 
    getRecruiterStats
);

router.get('/notifications',
    authMiddleware,
    authorizeRoles('seeker'),
    getMyNotifications
);

router.put('/notifications/:notificationId/read',
    authMiddleware,
    authorizeRoles('seeker'),
    markNotificationAsRead
);

export default router;
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';
import { applyForJob, getApplicantsForJob, getMyApplications, updateApplicationStatus } from '../controllers/applicationController.js';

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

export default router;
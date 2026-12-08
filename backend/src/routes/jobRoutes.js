import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';
import { createJob, deleteJob, getAllJobs, getRecruiterJobs, getSavedJobs, getSingleJob, jobUpdate, saveJob, unsaveJob } from '../controllers/jobController.js';


const router = express.Router();


router.post(
    '/',
    authMiddleware,
    authorizeRoles('recruiter'),
    createJob
);

router.get('/', getAllJobs);

router.get(
    '/saved-jobs',
    authMiddleware,
    authorizeRoles('seeker'),
    getSavedJobs
);

router.get(
    '/recruiter/my-jobs',
    authMiddleware,
    authorizeRoles('recruiter'),
    getRecruiterJobs
);

router.get('/:id', getSingleJob);

router.put(
    '/:id',
    authMiddleware,
    authorizeRoles('recruiter'),
    jobUpdate
);

router.delete(
    '/:id',
    authMiddleware,
    authorizeRoles('recruiter'),
    deleteJob
);

router.post(
    '/:jobId/save',
    authMiddleware,
    authorizeRoles('seeker'),
    saveJob
);

router.delete(
    '/:jobId/save',
    authMiddleware,
    authorizeRoles('seeker'),
    unsaveJob
);

export default router;
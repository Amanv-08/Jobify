import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';
import { createJob, deleteJob, getAllJobs, getRecruiterJobs, getSingleJob, jobUpdate } from '../controllers/jobController.js';


const router = express.Router();


router.post(
    '/',
    authMiddleware,
    authorizeRoles('recruiter'),
    createJob
);

router.get('/', getAllJobs);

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

router.get(
    '/recruiter/my-jobs',
    authMiddleware,
    authorizeRoles('recruiter'),
    getRecruiterJobs
)

export default router;
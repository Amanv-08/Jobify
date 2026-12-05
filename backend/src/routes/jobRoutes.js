import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';
import { createJob, getAllJobs } from '../controllers/jobController.js';


const router = express.Router();


router.post(
    '/',
    authMiddleware,
    authorizeRoles('recruiter'),
    createJob
);

router.get('/', getAllJobs);

export default router;
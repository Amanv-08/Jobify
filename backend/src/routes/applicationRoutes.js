import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';
import { applyForJob } from '../controllers/applicationController.js';

const router = express.Router();

router.post(
    '/:jobId/apply',
    authMiddleware,
    authorizeRoles('seeker'),
    applyForJob
);

export default router;
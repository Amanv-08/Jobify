import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { getMyProfile, updateMyProfile, uploadResume } from '../controllers/userController.js';
import authorizeRoles from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/profile', authMiddleware, getMyProfile);
router.put('/profile', authMiddleware, updateMyProfile);
router.put(
    '/resume',
    authMiddleware,
    authorizeRoles('seeker'),
    upload.single('resume'),
    uploadResume
);

export default router;
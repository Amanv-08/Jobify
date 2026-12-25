import User from '../models/user.js';
import imagekit from '../config/imagekit.js';

const getMyProfile = async (req, res) => {
    try {
        const getCurrentUser = await User.findById(req.user.id);

        if (!getCurrentUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        };

        return res.status(200).json({
            success: true,
            message: 'Profile fetched successfully',
            user: getCurrentUser,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const updateMyProfile = async (req, res) => {
    try {
        const { name, phone, location, skills } = req.body;

        const updateData = {};

        if (name !== undefined) updateData.name = name;
        if (phone !== undefined) updateData.phone = phone;
        if (location !== undefined) updateData.location = location;
        if (skills !== undefined) updateData.skills = skills;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide at least one field to update',
            });
        };

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            updateData,
            {
                returnDocument: 'after', /* return the updated document instead of the old one */
                runValidators: true,
            }
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user: updatedUser,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};


const uploadResume = async (req, res) => {
    try {
        /* Check whether the user has uploaded a resume */
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a resume',
            });
        };

        /* Check actual PDF file signature */
        const fileSignature = req.file.buffer
            .subarray(0, 5)
            .toString();

        if (fileSignature !== '%PDF-') {
            return res.status(400).json({
                success: false,
                message: 'Invalid PDF file',
            });
        }

        /* Find the authenticated user before uploading the file */
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        /* Upload the resume buffer to ImageKit */
        const result = await imagekit.upload({
            file: req.file.buffer,
            fileName: `resume-${req.user.id}.pdf`,
            folder: '/jobify/resumes',
        });

        /* Save the uploaded resume URL in the user's profile */
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                resume: result.url,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: 'Resume uploaded successfully',
            resume: updatedUser.resume,
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

export { getMyProfile, updateMyProfile, uploadResume };
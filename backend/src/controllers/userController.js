import User from '../models/user.js';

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
                new: true,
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

export { getMyProfile, updateMyProfile };
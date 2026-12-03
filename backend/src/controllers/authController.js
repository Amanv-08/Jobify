import userModel from '../models/user.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

async function registerUser(req, res) {
    try {
        const { name, email, password, role = 'seeker', skills } = req.body;

        const isUserAlreadyExists = await userModel.findOne({
            email: email.toLowerCase().trim(),
        });

        if (isUserAlreadyExists) {
            return res.status(409).json({
                message: 'user already exists with this email kindly use new email address',
            })
        };

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            name,
            email,
            password: hash,
            role,
            skills,
        });

        const token = jwt.sign({
            id: user._id,
            role: user.role,
        }, process.env.JWT_SECRET);

        res.cookie('token', token);

        res.status(201).json({
            message: "user registered successfully",
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

export { registerUser };
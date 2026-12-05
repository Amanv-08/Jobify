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

async function login(req, res) {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({
            email: email.toLowerCase().trim(),
        }).select('+password') /* because select:false is already declared in userModel so thats why select('+password') used here so that it override and explicitly fetch the password */

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'user not found',
            });
        };

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password,
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password',
            });
        };

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            }, process.env.JWT_SECRET,
            {
                expiresIn: '7d',
            }
        );

        /* used to securely store JWT token in browser cookie */
        res.cookie('token', token, {
            httpOnly: true, /* Prevent JavaScript from accessing the cookie */
            secure: process.env.NODE_ENV === 'production', /*  Send the cookie only over HTTPS in production */
            sameSite: 'lax', /* Control when the cookie can be sent with cross-site requests */
            maxAge: 7 * 24 * 60 * 60 * 1000, /* cookie expiration time to 7 days */
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

async function logout(req, res) {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "lax",
        });

        return res.status(200).json({
            success: true,
            message: 'Logout successful',
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

async function getCurrentUser(req, res) {
    try {
        const user = await userModel.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'user not found',
            })
        }

        return res.status(200).json({
            success: true,
            user:{
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            }
        });
    } catch(err){
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

export { registerUser, login, logout, getCurrentUser };
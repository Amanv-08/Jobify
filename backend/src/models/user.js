import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        select: false, /* protect password automatically retun from database */
    },
    role: {
        type: String,
        enum: ['seeker', 'recruiter', 'admin'],
        default: 'seeker',
    },
    phone: {
        type: String,
        trim: true,
    },
    location: {
        type: String,
        trim: true,
    },
    skills: {
        type: [String],
        default: [],
    },
    resume: {
        type: String,
        default: "",
    },
    savedJobs: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
        },
    ],
    profileImage: {
        type: String,
        default: "",
    },

}, { timestamps: true, } /* Mongodb automatically maintains 2 fields => createdAt : User kab create hua and updatedAt : User last kab update hua. */);

const userModel = mongoose.model('user', userSchema);
export default userModel;
import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
    {
        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Job',
            required: true,
        },
        applicant: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'user',
            required: true,
        },
        status: {
            type: String,
            enum: ['pending', 'shortlisted', 'rejected', 'accepted'],
            default: 'pending',
        },
    },
    {
        timestamps: true,
    }
);

/* One user can apply only once for a particular job */
applicationSchema.index(
    { job: 1, applicant: 1 },
    { unique: true }
);

const Application = mongoose.model('Application', applicationSchema);

export default Application;
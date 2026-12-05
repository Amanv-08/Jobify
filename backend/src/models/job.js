import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        company: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        location: {
            type: String,
            required: true,
            trim: true,
        },

        employmentType: {
            type: String,
            enum: ['full-time', 'part-time', 'internship', 'contract'],
            required: true,
        },

        salary: {
            min: {
                type: Number,
                min: 0,
            },
            max: {
                type: Number,
                min: 0,
                validate: {
                    validator: function (value) {
                        return value >= this.salary.min;
                    },
                    message: 'Maximum salary must be greater than or equal to minimum salary',
                },
            },
        },

        skills: {
            type: [String],
            default: [],
        },

        experienceLevel: {
            type: String,
            enum: ['fresher', 'junior', 'mid-level', 'senior'],
            required: true,
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        status: {
            type: String,
            enum: ['open', 'closed'],
            default: 'open',
        },
    },
    {
        timestamps: true,
    }
);

const Job = mongoose.model('Job', jobSchema);

export default Job;
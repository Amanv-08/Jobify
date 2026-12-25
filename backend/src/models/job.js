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
            trim: true,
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
            ref: 'user',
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

/* Salary validation */
jobSchema.pre('validate', function () {
    if (
        this.salary?.min != null &&
        this.salary?.max != null &&
        this.salary.min > this.salary.max
    ) {
        this.invalidate(
            'salary.max',
            'Maximum salary cannot be less than minimum salary'
        );
    }
});

const Job = mongoose.model('Job', jobSchema);

export default Job;
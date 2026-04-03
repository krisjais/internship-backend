import mongoose from 'mongoose';

const internshipSchema = mongoose.Schema({
    company: {
        type: String,
        required: [true, 'Please add a company name'],
    },
    role: {
        type: String,
        required: [true, 'Please add a role'],
    },
    status: {
        type: String,
        enum: ['Applied', 'Interview', 'Rejected', 'Offer'],
        default: 'Applied',
    },
    dateApplied: {
        type: Date,
        default: Date.now,
    },
    deadline: {
        type: Date,
    },
    url: {
        type: String,
    },
    notes: {
        type: String,
    },
}, {
    timestamps: true,
});

const Internship = mongoose.model('Internship', internshipSchema);

export default Internship;

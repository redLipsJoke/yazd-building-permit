const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    owner: {
        type: String,
        required: [true, 'Owner name is required'],
        trim: true,
    },
    address: {
        type: String,
        required: [true, 'Address is required'],
        trim: true,
    },
    area: {
        type: Number,
        required: [true, 'Area is required'],
        min: [1, 'Area must be at least 1 square meter'],
    },
    status: {
        type: String,
        enum: [
            'ثبت اولیه',           // Initial registration
            'در حال بررسی',        // Under review
            'نیاز به اصلاح',       // Needs correction
            'تایید شده',           // Approved
            'در انتظار پرداخت',    // Awaiting payment
            'پرداخت شده',          // Paid
            'صدور جواز',           // Permit issued
            'رد شده'               // Rejected
        ],
        default: 'ثبت اولیه',
    },
    fees: {
        type: Number,
        default: 0,
    },
    isPaid: {
        type: Boolean,
        default: false,
    },
    notes: {
        type: String,
        trim: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

// Update the updatedAt timestamp before saving
requestSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

// Calculate fees based on area (simple formula: 100,000 Rials per square meter)
requestSchema.methods.calculateFees = function () {
    this.fees = this.area * 100000;
    return this.fees;
};

const Request = mongoose.model('Request', requestSchema);

module.exports = Request;

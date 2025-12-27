const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
    donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    donorName: String,
    contactDetails: String,
    foodType: { type: String, enum: ['Veg', 'Non-Veg'], required: true },
    availableHours: Number,
    foodPlates: Number,
    deliveryOption: { type: String, enum: ['pickup', 'self'], required: true },
    address: String,

    isAvailable: { type: Boolean, default: true },

    expiresAt: { type: Date, required: true },
    ngo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

}, { timestamps: true });

donationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Donation', donationSchema);

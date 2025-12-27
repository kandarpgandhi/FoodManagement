const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    pinCode: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ['donor', 'ngo'],
        required: true
    },

    yearStarted: {
        type: Number,
        required: function () {
            return this.role === 'ngo';
        }
    },

    password: {
        type: String,
        required: true
    }

}, { timestamps: true })

module.exports = mongoose.model('User', userSchema);
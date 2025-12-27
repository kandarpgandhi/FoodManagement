const bcrypt = require('bcryptjs');
const Sib = require('sib-api-v3-sdk');
const path = require('path');

const User = require('../models/User');
const ForgotPasswordRequest = require('../models/ForgotPasswordRequest');

require('dotenv').config();

const client = Sib.ApiClient.instance;
client.authentications['api-key'].apiKey = process.env.SIB_API_KEY;
const tranEmailApi = new Sib.TransactionalEmailsApi();

exports.sendEmail = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: 'Email is required' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const request = await ForgotPasswordRequest.create({
            user: user._id
        });

        const resetLink = `http://localhost:3000/password/reset/${request._id}`;

        await tranEmailApi.sendTransacEmail({
            sender: {
                email: 'kandarpgandhi8@gmail.com',
                name: 'Food Donation Support'
            },
            to: [{ email }],
            subject: 'Reset Your Password',
            htmlContent: `
                <h3>Password Reset</h3>
                <p>Click below to reset your password:</p>
                <a href="${resetLink}">Reset Password</a>
                <p>If you didn’t request this, ignore this email.</p>
            `
        });

        res.json({ message: 'Reset link sent to your email' });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error sending reset email' });
    }
};

exports.getResetPage = async (req, res) => {
    const request = await ForgotPasswordRequest.findById(req.params.id);

    if (!request || !request.isActive) {
        return res.status(400).send('<h3>Reset link expired</h3>');
    }

    res.sendFile(path.join(__dirname, '../public', 'reset-password.html'));
};

exports.updatePassword = async (req, res) => {
    const { password } = req.body;

    if (!password) {
        return res.status(400).json({ message: 'Password required' });
    }

    const request = await ForgotPasswordRequest.findById(req.params.id);
    if (!request || !request.isActive) {
        return res.status(400).json({ message: 'Invalid or expired link' });
    }

    const user = await User.findById(request.user);

    user.password = await bcrypt.hash(password, 10);
    await user.save();

    request.isActive = false;
    await request.save();

    res.json({ message: 'Password updated successfully' });
};

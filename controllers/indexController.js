const User = require('../models/User');
const Donation = require('../models/Donation');

exports.getDashboardData = async (req, res) => {
    try {
        if (!req.user) {
            const ngos = await User.find({ role: 'ngo' })
                .select('name email phone city pinCode yearStarted');
            return res.json({ ngos });
        }

        if (req.user.role === 'donor') {
            const ngos = await User.find({
                role: 'ngo',
                $or: [
                    { city: req.user.city },
                    { pinCode: req.user.pinCode }
                ]
            }).select('name email phone city pinCode yearStarted');

            return res.json({ ngos });
        }



        if (req.user.role === 'ngo') {
            const donations = await Donation.find({
                isAvailable: true,
                expiresAt: { $gt: new Date() },
                $or: [
                    { address: new RegExp(req.user.city, 'i') },
                    { address: new RegExp(req.user.pinCode) }
                ]
            }).populate('donor', 'name phone city pinCode');

            return res.json({ donations });
        }


        res.status(400).json({ message: 'Invalid role' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};



exports.confirmDonation = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'ngo') {
            return res.status(403).json({ message: 'Only NGOs can confirm donations' });
        }

        const donation = await Donation.findById(req.params.id);

        if (!donation || !donation.isAvailable) {
            return res.status(400).json({ message: 'Donation not available' });
        }

        donation.isAvailable = false;
        donation.ngo = req.user.id;
        donation.expiresAt = null;
        await donation.save();

        res.json({ message: 'Donation confirmed successfully', donation });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};


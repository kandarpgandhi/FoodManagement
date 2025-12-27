const Donation = require('../models/Donation');

exports.postDonation = async (req, res) => {
    try {
        if (req.user.role !== 'donor') {
            return res.status(403).json({ message: 'Only donors can donate' });
        }

        const hours = Number(req.body.availableHours);

        const expiresAt = new Date(Date.now() + hours * 60 * 60 * 1000);

        const donation = new Donation({
            donor: req.user.id,
            donorName: req.body.donorName,
            contactDetails: req.body.contactDetails,
            foodType: req.body.foodType,
            availableHours: hours,
            foodPlates: req.body.foodPlates,
            deliveryOption: req.body.deliveryOption,
            address: req.body.address,
            expiresAt
        });

        await donation.save();
        res.status(201).json(donation);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

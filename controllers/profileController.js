const User = require('../models/User');
const Donation = require('../models/Donation');

const { Parser } = require('json2csv');
const s3 = require('../services/s3');
const { v4: uuidv4 } = require('uuid');


exports.getProfile = async (req, res) => {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
};


exports.updateProfile = async (req, res) => {
    const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        req.body,
        { new: true }
    ).select('-password');

    res.json(updatedUser);
};


exports.getHistory = async (req, res) => {
    let history;

    if (req.user.role === 'donor') {
        history = await Donation.find({ donor: req.user.id })
            .populate('ngo', 'name email phone');
    } else {
        history = await Donation.find({ ngo: req.user.id })
            .populate('donor', 'name email phone');
    }

    res.json(history);
};

exports.downloadHistory = async (req, res) => {
    try {
        let history;

        if (req.user.role === 'donor') {
            history = await Donation.find({ donor: req.user.id })
                .populate('ngo', 'name phone');
        } else {
            history = await Donation.find({ ngo: req.user.id })
                .populate('donor', 'name phone');
        }

        if (!history.length) {
            return res.status(400).json({ message: 'No history available' });
        }

        const data = history.map(d => ({
            Date: d.createdAt.toISOString().split('T')[0],
            Address: d.address,
            FoodType: d.foodType,
            Plates: d.foodPlates,
            Contact:
                req.user.role === 'donor'
                    ? d.ngo?.phone || 'N/A'
                    : d.donor?.phone || 'N/A'
        }));

        const parser = new Parser();
        const csv = parser.parse(data);

        const fileName = `history/${req.user.id}/${uuidv4()}.csv`;

        await s3
            .putObject({
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: fileName,
                Body: csv,
                ContentType: 'text/csv'
            })
            .promise();

        const signedUrl = s3.getSignedUrl('getObject', {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: fileName,
            Expires: 60 * 5
        });

        res.json({ url: signedUrl });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error generating CSV' });
    }
};
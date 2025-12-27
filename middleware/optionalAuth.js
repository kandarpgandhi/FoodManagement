
const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        req.user = null;
        return next();
    }

    try {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);
        req.user = user || null;

        next();
    } catch (err) {
        console.error('JWT error:', err.message);
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};


const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const indexController = require('../controllers/indexController');
const optionalAuth = require('../middleware/optionalAuth');

router.get('/dashboard', optionalAuth, indexController.getDashboardData);
router.put('/confirm-donation/:id', auth, indexController.confirmDonation);

module.exports = router;

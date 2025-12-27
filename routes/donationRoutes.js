const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const donationController = require('../controllers/donationController');

router.post('/', auth, donationController.postDonation);

module.exports = router;

const express = require('express');
const router = express.Router();
const controller = require('../controllers/forgetPasswordController');

router.post('/forgot', controller.sendEmail);
router.get('/reset/:id', controller.getResetPage);
router.post('/reset/:id', controller.updatePassword);

module.exports = router;

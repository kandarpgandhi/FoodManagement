const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/profileController');

router.get('/', auth, controller.getProfile);
router.put('/', auth, controller.updateProfile);
router.get('/history', auth, controller.getHistory);

router.get('/history/download', auth, controller.downloadHistory);


module.exports = router;

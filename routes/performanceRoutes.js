const express = require('express');
const { getPerformanceStats } = require('../controllers/performanceController');
const protect = require('../middleware/authMiddleware.js');

const router = express.Router();

router.get('/', protect, getPerformanceStats);

module.exports = router;

const express = require('express');
const router = express.Router();
const {
    getDashboardStats,
    getSellerDashboardStats
} = require('../controllers/dashboard.controller');

// Dashboard routes
router.get('/stats', getDashboardStats);
router.get('/seller/:sellerId/stats', getSellerDashboardStats);

module.exports = router;

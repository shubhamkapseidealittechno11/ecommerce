const express = require('express');
const router = express.Router();
const {
    getSellerProfile,
    updateSellerProfile,
    getAllSellers
} = require('../controllers/seller.controller');

// Seller routes
router.get('/', getAllSellers);
router.get('/:id', getSellerProfile);
router.put('/:id', updateSellerProfile);

module.exports = router;

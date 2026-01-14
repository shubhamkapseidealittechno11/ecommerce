const express = require('express');
const router = express.Router();
const { registerSeller, registerCustomer, loginSeller, loginCustomer } = require('../controllers/users.controllers');

// Register routes
router.post('/register/seller', registerSeller);
router.post('/register/customer', registerCustomer);

// Login routes
router.post('/login/seller', loginSeller);
router.post('/login/customer', loginCustomer);

module.exports = router;

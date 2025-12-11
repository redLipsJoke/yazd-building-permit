const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

// POST /api/pay/:id - Process payment
router.post('/:id', paymentController.processPayment);

// GET /api/pay/:id - Get payment information
router.get('/:id', paymentController.getPaymentInfo);

module.exports = router;

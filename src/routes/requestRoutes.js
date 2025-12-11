const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');

// POST /api/requests - Create new request
router.post('/', requestController.createRequest);

// GET /api/requests - Get all requests
router.get('/', requestController.getAllRequests);

// GET /api/requests/:id - Get single request
router.get('/:id', requestController.getRequestById);

// PATCH /api/requests/:id - Update request status
router.patch('/:id', requestController.updateRequestStatus);

// DELETE /api/requests/:id - Delete request
router.delete('/:id', requestController.deleteRequest);

module.exports = router;

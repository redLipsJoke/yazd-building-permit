const Request = require('../models/Request');

// Create a new permit request
exports.createRequest = async (req, res) => {
    try {
        const { owner, address, area } = req.body;

        // Validate required fields
        if (!owner || !address || !area) {
            return res.status(400).json({
                success: false,
                message: 'All fields (owner, address, area) are required',
            });
        }

        // Create new request
        const request = new Request({
            owner,
            address,
            area,
        });

        // Calculate fees
        request.calculateFees();

        // Save to database
        await request.save();

        res.status(201).json({
            success: true,
            message: 'Request created successfully',
            data: request,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating request',
            error: error.message,
        });
    }
};

// Get all requests
exports.getAllRequests = async (req, res) => {
    try {
        const requests = await Request.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: requests.length,
            data: requests,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching requests',
            error: error.message,
        });
    }
};

// Get single request by ID
exports.getRequestById = async (req, res) => {
    try {
        const request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: 'Request not found',
            });
        }

        res.status(200).json({
            success: true,
            data: request,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching request',
            error: error.message,
        });
    }
};

// Update request status
exports.updateRequestStatus = async (req, res) => {
    try {
        const { status, notes } = req.body;

        const request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: 'Request not found',
            });
        }

        // Update fields
        if (status) request.status = status;
        if (notes) request.notes = notes;

        await request.save();

        res.status(200).json({
            success: true,
            message: 'Request updated successfully',
            data: request,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating request',
            error: error.message,
        });
    }
};

// Delete request
exports.deleteRequest = async (req, res) => {
    try {
        const request = await Request.findByIdAndDelete(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: 'Request not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Request deleted successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting request',
            error: error.message,
        });
    }
};

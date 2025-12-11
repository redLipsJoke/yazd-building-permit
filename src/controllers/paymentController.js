const Request = require('../models/Request');

// Process fake payment
exports.processPayment = async (req, res) => {
    try {
        const request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: 'Request not found',
            });
        }

        // Check if already paid
        if (request.isPaid) {
            return res.status(400).json({
                success: false,
                message: 'Request has already been paid',
            });
        }

        // Check if request is in approved status
        if (request.status !== 'تایید شده' && request.status !== 'در انتظار پرداخت') {
            return res.status(400).json({
                success: false,
                message: 'Request must be approved before payment',
                currentStatus: request.status,
            });
        }

        // Simulate payment processing
        request.isPaid = true;
        request.status = 'پرداخت شده';
        await request.save();

        res.status(200).json({
            success: true,
            message: 'Payment processed successfully (FAKE)',
            data: {
                requestId: request._id,
                amount: request.fees,
                isPaid: request.isPaid,
                status: request.status,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error processing payment',
            error: error.message,
        });
    }
};

// Get payment information
exports.getPaymentInfo = async (req, res) => {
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
            data: {
                requestId: request._id,
                owner: request.owner,
                area: request.area,
                fees: request.fees,
                isPaid: request.isPaid,
                status: request.status,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching payment information',
            error: error.message,
        });
    }
};

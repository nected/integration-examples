const nectedService = require('../services/nected.service');

/**
 * Test Controller
 * This controller handles test endpoints for Nected API integration
 */
class TestController {
    /**
     * Test Nected Rule API endpoint
     * GET /test
     *
     * This endpoint demonstrates how to call the Nected API with sample parameters
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    async testRuleAPI(req, res) {
        try {
            const result = await nectedService.testRuleAPI();

            if (result.success) {
                return res.status(result.statusCode).json({
                    success: true,
                    data: result.data
                });
            } else {
                return res.status(result.statusCode || 500).json({
                    success: false,
                    error: result.error,
                    message: result.message
                });
            }
        } catch (error) {
            return res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: error.message
            });
        }
    }

    /**
     * Custom Rule API endpoint with request body parameters
     * POST /test/custom
     *
     * This endpoint allows you to pass custom parameters in the request body
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    async testCustomRuleAPI(req, res) {
        try {
            const params = req.body.params || req.body;
            const result = await nectedService.callRuleAPI(params);

            if (result.success) {
                return res.status(result.statusCode).json({
                    success: true,
                    data: result.data
                });
            } else {
                return res.status(result.statusCode || 500).json({
                    success: false,
                    error: result.error,
                    message: result.message
                });
            }
        } catch (error) {
            return res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: error.message
            });
        }
    }
}

module.exports = new TestController();

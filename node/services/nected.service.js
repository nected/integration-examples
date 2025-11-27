const axios = require('axios');
const nectedConfig = require('../config/nected.config');

/**
 * Nected Service
 * This service handles all interactions with the Nected API
 *
 * The service is responsible for:
 * - Building the request payload
 * - Making HTTP requests to Nected API
 * - Handling responses and errors
 * - Logging request/response details
 */
class NectedService {
    /**
     * Build the payload for Nected Rule API
     * @param {Object} params - Custom parameters for the rule
     * @returns {Object} Formatted payload
     */
    buildPayload(params = {}) {
        return {
            environment: nectedConfig.environment,
            params: params
        };
    }

    /**
     * Call Nected Rule API
     * @param {Object} params - Parameters to send to the rule
     * @returns {Promise<Object>} API response data
     */
    async callRuleAPI(params) {
        try {
            const url = nectedConfig.getRuleUrl();
            const payload = this.buildPayload(params);
            const headers = nectedConfig.getHeaders();

            const response = await axios.post(url, payload, { headers });

            return {
                success: true,
                statusCode: response.status,
                data: response.data
            };

        } catch (error) {
            if (error.response) {
                // Server responded with error status
                return {
                    success: false,
                    statusCode: error.response.status,
                    error: error.response.data,
                    message: error.message
                };
            } else if (error.request) {
                // Request was made but no response received
                return {
                    success: false,
                    error: 'No response from server',
                    message: error.message
                };
            } else {
                // Error in request setup
                return {
                    success: false,
                    error: 'Request setup error',
                    message: error.message
                };
            }
        }
    }

    /**
     * Test method with sample parameters
     * This method demonstrates how to call the rule API with sample data
     * @returns {Promise<Object>} API response
     */
    async testRuleAPI() {
        const sampleParams = {
            _id: 0,
            base_price: 100000,
            datetime: '2025-07-04T14:30:00Z'
        };

        return await this.callRuleAPI(sampleParams);
    }
}

module.exports = new NectedService();

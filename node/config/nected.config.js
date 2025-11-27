require('dotenv').config();

/**
 * Nected API Configuration
 * This configuration file loads environment variables for Nected API integration
 */
const nectedConfig = {
    // Base URL for Nected API (up to /nected path)
    baseUrl: process.env.NECTED_BASE_URL || 'https://nected-59.nected.io/nected',

    // Rule ID to be appended to the URL
    ruleId: process.env.NECTED_RULE_ID || '8c432b6e-3275-4ef3-9726-76a10d3a16b3',

    // Environment for rule execution (staging/production)
    environment: process.env.NECTED_ENVIRONMENT || 'staging',

    // API Key for authentication (if required)
    apiKey: process.env.NECTED_API_KEY || 'your-api-key',

    // Server port
    port: process.env.PORT || 8000,

    /**
     * Get the complete rule URL
     * @returns {string} Full URL for the rule API
     */
    getRuleUrl() {
        return `${this.baseUrl}/rule/${this.ruleId}`;
    },

    /**
     * Get headers for API request
     * @returns {Object} Headers object
     */
    getHeaders() {
        const headers = {
            'Content-Type': 'application/json'
        };

        if (this.apiKey) {
            headers['x-api-key'] = this.apiKey;
        }

        return headers;
    }
};

module.exports = nectedConfig;

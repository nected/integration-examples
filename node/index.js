const express = require('express');
const nectedConfig = require('./config/nected.config');
const testController = require('./controllers/test.controller');

/**
 * Nected Node.js Integration Example
 *
 * This application demonstrates how to integrate Nected API in a Node.js project
 * It provides REST endpoints to test the Nected Rule API
 *
 * For more information, visit: https://docs.nected.ai/
 */

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Routes
/**
 * GET /
 * Health check endpoint
 */
app.get('/', (req, res) => {
    res.json({
        message: 'Nected Node.js Integration Example',
        status: 'running',
        documentation: 'https://docs.nected.ai/',
        endpoints: {
            'GET /test': 'Test Nected Rule API with sample parameters',
            'POST /test/custom': 'Test Nected Rule API with custom parameters'
        }
    });
});

/**
 * GET /test
 * Test Nected Rule API with sample parameters
 */
app.get('/test', testController.testRuleAPI.bind(testController));

/**
 * POST /test/custom
 * Test Nected Rule API with custom parameters from request body
 */
app.post('/test/custom', testController.testCustomRuleAPI.bind(testController));

// Error handling middleware
app.use((err, req, res, next) => {
    res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: err.message
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Not found',
        message: `Cannot ${req.method} ${req.path}`
    });
});

// Start server
const PORT = nectedConfig.port;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

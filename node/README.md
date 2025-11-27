# Nected Node.js Integration Example

This project demonstrates how to integrate Nected API in a Node.js application using Express.js.

## Documentation

For complete documentation on Nected API, visit: [https://docs.nected.ai/](https://docs.nected.ai/)

## Project Structure

```
node/
├── config/
│   └── nected.config.js       # Configuration loader
├── controllers/
│   └── test.controller.js     # API controllers
├── services/
│   └── nected.service.js      # Nected API service
├── .env                        # Environment variables (not in git)
├── .gitignore
├── index.js                    # Main application file
├── package.json
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
cd integration-examples/node
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:

Edit the `.env` file and update with your Nected API credentials:

```env
# Nected API Configuration
NECTED_BASE_URL=https://nected-59.nected.io/nected
NECTED_RULE_ID=8c432b6e-3275-4ef3-9726-76a10d3a16b3
NECTED_ENVIRONMENT=staging
NECTED_API_KEY=your-api-key

# Server Configuration
PORT=3000
```

## Configuration

The application uses a modular configuration approach:

- **Base URL**: Configure up to `/nected` path (e.g., `https://nected-59.nected.io/nected`)
- **Rule ID**: The specific rule ID is appended automatically
- **Environment**: Set to `staging` or `production`
- **API Key**: Optional, add if your Nected API requires authentication

## Running the Application

Start the server:

```bash
npm start
```

The server will start on `http://localhost:3000` (or your configured PORT).

## API Endpoints

### 1. Health Check
```bash
GET http://localhost:3000/
```

Returns server status and available endpoints.

### 2. Test Nected Rule API (Sample Parameters)
```bash
GET http://localhost:3000/test
```

This endpoint calls the Nected Rule API with sample parameters:
```json
{
  "_id": 0,
  "base_price": 100000,
  "datetime": "2025-07-04T14:30:00Z"
}
```

**Example:**
```bash
curl http://localhost:3000/test
```

### 3. Test with Custom Parameters
```bash
POST http://localhost:3000/test/custom
Content-Type: application/json

{
  "params": {
    "_id": 1,
    "base_price": 150000,
    "datetime": "2025-07-05T10:00:00Z"
  }
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/test/custom \
  -H "Content-Type: application/json" \
  -d '{
    "params": {
      "_id": 1,
      "base_price": 150000,
      "datetime": "2025-07-05T10:00:00Z"
    }
  }'
```

## Code Structure

### Configuration Layer (`config/nected.config.js`)
- Loads environment variables
- Provides configuration getters
- Builds complete API URLs

### Service Layer (`services/nected.service.js`)
- Handles API communication
- Builds request payloads
- Manages error handling
- Logs requests and responses

### Controller Layer (`controllers/test.controller.js`)
- Handles HTTP requests
- Validates input
- Returns formatted responses

### Main Application (`index.js`)
- Express server setup
- Route definitions
- Middleware configuration

## Using Nected API in Your Code

### Basic Usage

```javascript
const nectedService = require('./services/nected.service');

// Call with custom parameters
const params = {
  _id: 0,
  base_price: 100000,
  datetime: '2025-07-04T14:30:00Z'
};

const result = await nectedService.callRuleAPI(params);

if (result.success) {
  console.log('Success:', result.data);
} else {
  console.error('Error:', result.error);
}
```

### Direct API Call (Without Service Layer)

```javascript
const axios = require('axios');

const url = "https://nected-59.nected.io/nected/rule/8c432b6e-3275-4ef3-9726-76a10d3a16b3";
const payload = {
  environment: "staging",
  params: {
    _id: 0,
    base_price: 100000,
    datetime: "2025-07-04T14:30:00Z"
  }
};

axios.post(url, payload, {
  headers: { "Content-Type": "application/json" }
})
.then(response => {
  console.log("Response Code:", response.status);
  console.log("Response Body:", response.data);
})
.catch(error => {
  if (error.response) {
    console.error("Error Code:", error.response.status);
    console.error("Error Body:", error.response.data);
  } else {
    console.error("Error:", error.message);
  }
});
```

## Error Handling

The application includes comprehensive error handling:

- **Network Errors**: Handles connection issues
- **API Errors**: Captures and logs API error responses
- **Validation Errors**: Returns proper error messages
- **Server Errors**: Catches unhandled exceptions

## Logging

All API requests and responses are logged to the console:
- Request URL and payload
- Response status and data
- Error details (if any)

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NECTED_BASE_URL` | Base URL up to /nected path | `https://nected-59.nected.io/nected` |
| `NECTED_RULE_ID` | Rule ID to execute | `8c432b6e-3275-4ef3-9726-76a10d3a16b3` |
| `NECTED_ENVIRONMENT` | Environment (staging/production) | `staging` |
| `NECTED_API_KEY` | API key for authentication | `your-api-key` |
| `PORT` | Server port | `3000` |

## Troubleshooting

### Module not found error
```bash
npm install
```

### Connection refused
- Check if the Nected API URL is correct
- Verify your network connection
- Ensure the rule ID is valid

### Authentication error
- Verify your API key in `.env` file
- Check if the API key is required for your endpoint

## Additional Resources

- [Nected Documentation](https://docs.nected.ai/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Documentation](https://expressjs.com/)
- [Axios Documentation](https://axios-http.com/)

## License

MIT

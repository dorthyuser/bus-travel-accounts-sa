# Bus Travel Accounts Service (Migrated)

This repository is a Node.js / Express migration of a legacy MuleSoft API project for managing customer accounts.

Features:
- Express.js with ES Modules
- Helmet + Morgan for security and logging
- Joi validation for request payloads
- In-memory data store simulating Salesforce
- Structured error responses comparable to legacy service
- Additional DELETE /accounts endpoint added

Available endpoints (mounted under /api/v1):
- GET /accounts?email={email} - list accounts by email (returns 204 and [] when none)
- POST /accounts - create account (returns { id })
- PUT /accounts/:id - update account (returns { id })
- DELETE /accounts - delete account by id (body or query) (returns { id } if deleted or 204 and [] if not found)

Run locally:
1. Copy .env.example to .env and adjust variables
2. npm install
3. npm run dev (for development) or npm start

Notes:
- This project uses an in-memory store to simulate Salesforce interactions.
- Error events are appended to a local S3-errors file (configurable via S3_ERRORS_FILE env).

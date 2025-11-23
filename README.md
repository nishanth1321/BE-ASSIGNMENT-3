CRM Backend – Customer Relationship Management System
A backend system built using Node.js, Express.js, MongoDB, and Mongoose, providing APIs for
authentication, customer management, and case/assignment tracking.
FEATURES
User Authentication:
- JWT-based authentication
- Password hashing
- Role-based structure
Customer Management:
- Create
- Read
- Update
- Delete
Case / Assignment Management:
- Create support cases
- Assign to agents/users
- Track status (open, in progress, closed)
PROJECT STRUCTURE
crm-backend/
app/
controllers/
models/
routes/
middleware/
services/
config/
docs/
tests/
.env
package.json
server.js
INSTALLATION & SETUP
1. Clone Repository:
git clone
cd crm-backend
2. Install Dependencies:
npm install
3. Create .env File:
PORT=5000
MONGO_URI=mongodb://localhost:27017/crm_db
JWT_SECRET=supersecretkey
JWT_EXPIRES_IN=1d
RUNNING THE PROJECT
Development:
npm run dev
Production:
npm start
API DOCUMENTATION
Full API documentation is available in docs/api.md.
POSTMAN TESTING
APIs tested include:
- POST /api/auth/register
- POST /api/auth/login
- POST /api/customers
- GET /api/customers
- POST /api/cases
- GET /api/cases
EVALUATION CRITERIA
Code Quality – Clean & modular
Implementation – Fully functional backend
Error Handling – Centralized handler included
Documentation – api.md & README included
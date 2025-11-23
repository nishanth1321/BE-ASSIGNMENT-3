CRM Backend – API Documentation
BASE URL:
http://localhost:5000
1. AUTHENTICATION APIs
POST /api/auth/register
Registers a new user.
Request Body:
{
"username": "admin",
"password": "password123",
"role": "admin"
}
POST /api/auth/login
Authenticates user and returns JWT.
Request Body:
{
"username": "admin",
"password": "password123"
}
2. CUSTOMER APIs (Protected Routes)
GET /api/customers
Fetch all customers.
GET /api/customers/:id
Fetch single customer by ID.
POST /api/customers
Create a customer.
Request Body:
{
"name": "John Doe",
"contact_info": {
"email": "john@example.com",
"phone": "9876543210",
"address": "Chennai"
},
"status": "active"
}
PATCH /api/customers/:id
Update a customer.
DELETE /api/customers/:id
Delete a customer.
3. CASE APIs (Protected Routes)
GET /api/cases
Fetch all cases.
POST /api/cases
Create a case.
Request Body:
{
"customer_id": "string",
"assigned_to": "string",
"priority": "high",
"status": "open",
"description": "Customer cannot access account"
}
PATCH /api/cases/:id
Update case status.
END OF DOCUMENTATION
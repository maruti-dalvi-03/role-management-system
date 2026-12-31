# Project Setup Guide

## 1. Prerequisites

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- Git

## 2. Clone the Repository

```bash
git clone https://github.com/maruti-dalvi-03/role-management-system.git

cd role-management-system
```

## 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=5001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/role_management
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=YourStrongPassword123!
```

Replace the credentials and configuration with your own values.

## 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

## 5. Database Initialization

Make sure MongoDB is running.

Start the backend:

```bash
cd backend
npm run dev
```

On startup, the backend automatically:

- Connects to MongoDB.
- Creates the default Admin, Manager, and Employee roles.
- Creates the initial administrator account using `ADMIN_EMAIL` and `ADMIN_PASSWORD`, if it does not already exist.

**Default administrator credentials are the values configured in your backend `.env` file.**

## 6. Generate Dummy Users for Testing

The project includes a script to generate 27 pagination test users.

Run:

```bash
cd backend
node /src/utils/seedDatabase.js
```

Adjust the script path if your file is stored in a different directory.

The script:
- Creates 27 test users.
- Assigns Employee and Manager roles.
- Avoids inserting duplicate email addresses.
- Uses the following password for all generated users:

```text
Test@12345
```

Example test accounts:

```text
pagination.test01@example.com
pagination.test02@example.com
pagination.test03@example.com
```

The script requires the default roles to exist first, so start the backend at least once before running it.

## 7. Start the Frontend

```bash
cd frontend
npm run dev
```

Open:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5001
```

Backend health check:

```text
http://localhost:5001/api/health
```

## 8. Important Notes

- Keep MongoDB running while using the application.
- Never commit `.env` files or real credentials.
- The dummy-user script can be executed again safely; existing test emails are skipped.
- Use the dummy accounts to test searching, role filtering, and pagination.
# CloudOps – Cloud Incident Management System

CloudOps is a full-stack MERN application designed to help users monitor, manage and resolve cloud infrastructure incidents through a centralized dashboard.

## Features

- User registration and login
- JWT-based authentication
- Protected application routes
- Create, read, update and delete incidents
- Incident severity and status management
- Search and filtering
- Dashboard statistics and charts
- User-specific incident access
- Input validation and centralized error handling
- Responsive user interface

## Technology Stack

**Frontend:** React.js, Vite, Axios, React Router, Recharts, Lucide React

**Backend:** Node.js, Express.js, Mongoose

**Database:** MongoDB Atlas

**Security:** JWT, bcryptjs, Helmet, Express Rate Limit

**Development Tools:** VS Code, Git, GitHub, Postman, Code0

## Project Structure

```text
CloudOps/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   └── .env.example
├── docs/
│   ├── screenshots/
│   ├── CODE0_USAGE.md
│   └── TESTING.md
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or compatible MongoDB instance
- Git

### Clone the repository

```bash
git clone https://github.com/vaishnavi123-ux/CloudOps
cd CloudOps
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

Backend URL: http://localhost:5000

### Frontend Setup

Open another terminal.

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Server health check |
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/me | Get user profile |
| POST | /api/incidents | Create incident |
| GET | /api/incidents | List incidents |
| GET | /api/incidents/:id | View incident |
| PUT | /api/incidents/:id | Update incident |
| DELETE | /api/incidents/:id | Delete incident |
| GET | /api/incidents/stats | Dashboard statistics |

Incident endpoints require a valid JWT Bearer token.

## Application Screenshots

### Login

![Login](docs/screenshots/login.png)

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Incident Management

![Incidents](docs/screenshots/incidents.png)

### Create Incident

![Create Incident](docs/screenshots/create-incident.png)

## Testing

See [Testing Documentation](docs/TESTING.md) for actual test cases and results.

## AI-Assisted Development

Code0 was used during development and code review. Details of actual AI interactions and independent verification are documented in [Code0 Usage](docs/CODE0_USAGE.md).

## Future Enhancements

- Role-based access control
- Email notifications
- Incident assignment
- Incident activity history
- Automated cloud monitoring integration
- Additional automated test coverage

## Author

Vaishnavi Dhumal

Developed as part of the Frigga Cloud Software Developer Internship Assessment.
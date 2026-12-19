
# CloudOps – Cloud Incident Management System

A full-stack MERN application for monitoring, managing, and resolving cloud infrastructure incidents through a centralized dashboard.

Developed as part of the Frigga Cloud Software Developer Internship Technical Assessment.

## Project Overview

Cloud infrastructure incidents can affect application availability, system performance, and business operations. Managing these incidents manually can lead to delayed responses and inefficient tracking.

CloudOps provides a centralized platform where users can report incidents, assign severity levels, track incident status, and visualize incident statistics.

## Key Features

- User registration and login
- JWT-based authentication
- Password hashing using bcryptjs
- Protected frontend and backend routes
- Create, read, update, and delete incidents
- Incident severity classification
- Incident lifecycle management
- Search and filtering
- Interactive dashboard with charts
- User-specific incident access
- Input validation and error handling
- Responsive user interface
- API rate limiting

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| API Integration | Axios |
| Routing | React Router |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Security | Helmet, CORS, Express Rate Limit |
| Testing | Postman, Browser Testing |
| Version Control | Git, GitHub |
| AI Development Tool | Code0 |

## System Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend]
    B -->|Axios REST API| C[Express Backend]
    C --> D[Authentication and Validation]
    D --> E[Controllers]
    E --> F[Mongoose Models]
    F --> G[(MongoDB Atlas)]
    G --> F
    F --> E
    E --> C
    C -->|JSON Response| B
```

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
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── .env.example
├── docs/
│   ├── screenshots/
│   ├── code0/
│   ├── ARCHITECTURE.md
│   ├── CODE0_USAGE.md
│   └── TESTING.md
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/vaishnavi123-ux/CloudOps
cd CloudOps
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

Backend URL:

http://localhost:5000

### 3. Frontend Setup

Open another terminal from the project root.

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

Frontend URL:

http://localhost:5173

## Application Modules

### Authentication

Users can register and log in securely. JWT authentication protects incident management APIs and application routes.

### Dashboard

The dashboard displays:

- Total incidents
- Open incidents
- Incidents in progress
- Resolved incidents
- Critical incidents
- Incident distribution charts
- Recent incidents

### Incident Management

Users can create, view, update, and delete incidents associated with their accounts.

### Incident Severity

- Low
- Medium
- High
- Critical

### Incident Status

- Open
- In Progress
- Resolved

### Search and Filtering

Users can search incidents by title or service and filter incidents according to severity and status.

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/me | Retrieve user profile |

### Incident APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/incidents | Create incident |
| GET | /api/incidents | Retrieve incidents |
| GET | /api/incidents/:id | Retrieve incident details |
| PUT | /api/incidents/:id | Update incident |
| DELETE | /api/incidents/:id | Delete incident |
| GET | /api/incidents/stats | Retrieve dashboard statistics |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check backend availability |

Protected endpoints require a valid JWT Bearer token.

## Database Design

### Users Collection

- Name
- Email
- Hashed password
- Creation timestamp
- Update timestamp

### Incidents Collection

- Title
- Description
- Affected service
- Severity
- Status
- Created by
- Creation timestamp
- Update timestamp

Each incident is associated with its owner through a MongoDB ObjectId reference.

## Application Screenshots

### Login Page

![Login](docs/screenshots/login.png)

### Registration Page

![Registration](docs/screenshots/register.png)

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Incident Management

![Incident Management](docs/screenshots/incidents.png)

### Create Incident

![Create Incident](docs/screenshots/create-incident.png)

### Edit Incident

![Edit Incident](docs/screenshots/edit-incident.png)

### Search and Filtering

![Search and Filtering](docs/screenshots/search-filter.png)

### Validation and Error Handling

![Validation](docs/screenshots/validation.png)

## Testing

The application is tested using Postman and browser-based functional testing.

Testing covers authentication, CRUD operations, input validation, authorization, dashboard statistics, search, filtering, and error handling.

Detailed test cases and actual results:

[Testing Documentation](docs/TESTING.md)

## Code Quality

The project follows a modular architecture with separate controllers, models, routes, middleware, API configuration, React components, and application pages.

Frontend quality checks:

```bash
cd frontend
npm run lint
npm run build
```

## Code0 AI-Assisted Development

Code0 was used as an AI-assisted development and code review tool during the project.

The following activities document the actual assistance received, implementation decisions, independent verification, and outcomes.

[Insert summaries of 3–5 actual Code0 activities here.]

Detailed documentation:

[Code0 Usage Documentation](docs/CODE0_USAGE.md)

## Security

- Password hashing
- JWT authentication
- Protected API routes
- User-specific incident authorization
- Input validation
- Centralized error handling
- API rate limiting
- Environment variable configuration

Sensitive credentials are excluded from the public repository.

## Challenges and Problem Solving

During development, challenges included MongoDB Atlas connectivity, authentication integration, API testing, frontend-backend communication, and error handling.

The application was developed incrementally by implementing and verifying individual modules before integrating the complete system.

## Known Limitations

- Incidents are reported manually.
- Automated cloud infrastructure monitoring is not implemented.
- Organization-wide role-based access is not implemented.
- JWT tokens are stored in browser local storage for this prototype.
- Automated testing coverage is limited.

## Future Enhancements

- Automated cloud monitoring integration
- Role-based access control
- Incident assignment
- Email notifications
- Incident activity history
- Automated testing
- Cloud deployment

## Additional Documentation

- [System Architecture](docs/ARCHITECTURE.md)
- [Testing Documentation](docs/TESTING.md)
- [Code0 Usage](docs/CODE0_USAGE.md)

## Author

**Vaishnavi Dhumal**

Final-Year Electronics and Telecommunication Engineering Student

Developed for the Frigga Cloud Software Developer Internship Technical Assessment.


# CloudOps – System Architecture

## 1. Architecture Overview

CloudOps follows a three-tier architecture consisting of a presentation layer, application layer, and database layer.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios API Client]
    C --> D[Express REST API]
    D --> E[JWT Authentication]
    E --> F[Incident Controllers]
    F --> G[Mongoose ODM]
    G --> H[(MongoDB Atlas)]
```

## 2. Presentation Layer

The frontend is developed using React.js and Vite.

Responsibilities:

- User registration and login
- Dashboard visualization
- Incident management
- Search and filtering
- Form validation
- Error and success messages
- Protected application routes

React Router manages navigation, Axios handles API communication, and Recharts provides dashboard visualizations.

## 3. Application Layer

The backend is developed using Node.js and Express.js.

Responsibilities:

- REST API development
- User authentication
- Authorization
- Business logic
- Incident CRUD operations
- Request validation
- Error handling
- Dashboard statistics

The backend separates routes, controllers, middleware, and database models to improve maintainability.

## 4. Database Layer

MongoDB Atlas stores user and incident information.

Mongoose provides schema definitions, validation, and database interaction.

## 5. Database Relationship

```mermaid
erDiagram
    USER ||--o{ INCIDENT : creates

    USER {
        ObjectId id
        string name
        string email
        string password
        date createdAt
    }

    INCIDENT {
        ObjectId id
        string title
        string description
        string service
        string severity
        string status
        ObjectId createdBy
        date createdAt
        date updatedAt
    }
```

A user can create multiple incidents. Each incident belongs to one user.

## 6. Authentication Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant R as React
    participant E as Express
    participant M as MongoDB

    U->>R: Enter login credentials
    R->>E: POST /api/auth/login
    E->>M: Retrieve user
    M-->>E: User record
    E->>E: Verify hashed password
    E-->>R: JWT and user information
    R->>R: Store authentication session
    R-->>U: Display dashboard
```

## 7. Incident Creation Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant R as React
    participant E as Express
    participant M as MongoDB

    U->>R: Submit incident form
    R->>E: POST /api/incidents with JWT
    E->>E: Verify JWT and validate input
    E->>M: Save incident
    M-->>E: Created incident
    E-->>R: HTTP 201 Created
    R-->>U: Display success message
```

## 8. Incident Lifecycle

```mermaid
flowchart LR
    A[Open] --> B[In Progress]
    B --> C[Resolved]
```

Users can update incident status according to their requirements.

## 9. Dashboard Statistics

Dashboard statistics are calculated using incident records associated with the authenticated user.

The dashboard displays:

- Total incidents
- Open incidents
- In-progress incidents
- Resolved incidents
- Critical incidents

The frontend retrieves these statistics through the dashboard statistics API and displays them using cards and charts.

## 10. Security Architecture

- Password hashing using bcryptjs
- JWT authentication
- Protected backend routes
- User-specific incident authorization
- Request validation
- Helmet security middleware
- API rate limiting
- CORS configuration
- Environment variable protection

## 11. Design Decisions

React was selected for reusable UI components and dynamic rendering.

Express was selected for lightweight REST API development.

MongoDB was selected for flexible document-based data storage.

JWT was selected for token-based authentication.

The modular architecture separates responsibilities and supports future enhancements.

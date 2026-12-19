
# CloudOps – Testing Documentation

## 1. Testing Objective

The objective of testing is to verify application functionality, authentication, authorization, input validation, API integration, and error handling.

## 2. Testing Environment

- Operating System: Windows
- Frontend: React.js and Vite
- Backend: Node.js and Express.js
- Database: MongoDB Atlas
- API Testing Tool: Postman
- Browser: Google Chrome
- Development Environment: Visual Studio Code

## 3. Backend API Testing

| ID | Test Case | Expected Result | Actual Result |
|---|---|---|---|
| API01 | Health check | 200 OK | Pending |
| API02 | User registration | 201 Created | Pending |
| API03 | Valid login | 200 OK with JWT | Pending |
| API04 | Invalid login | Authentication rejected | Pending |
| API05 | Missing JWT | 401 Unauthorized | Pending |
| API06 | Create incident | 201 Created | Pass |
| API07 | Retrieve incidents | 200 OK | Pending |
| API08 | Retrieve incident details | 200 OK | Pending |
| API09 | Update incident | 200 OK | Pending |
| API10 | Delete incident | 200 OK | Pending |
| API11 | Search incidents | Matching results | Pending |
| API12 | Filter incidents | Filtered results | Pending |
| API13 | Dashboard statistics | Correct counts | Pending |
| API14 | Invalid incident data | Validation error | Pending |
| API15 | Access another user's incident | Access denied | Pending |

## 4. Frontend Functional Testing

| ID | Test Case | Expected Result | Actual Result |
|---|---|---|---|
| UI01 | Open login page | Login form displayed | Pending |
| UI02 | Register user | Account created | Pending |
| UI03 | Login successfully | Dashboard displayed | Pending |
| UI04 | Incorrect password | Error message displayed | Pending |
| UI05 | Create incident | Incident added | Pending |
| UI06 | View incident | Details displayed | Pending |
| UI07 | Edit incident | Changes saved | Pending |
| UI08 | Delete incident | Incident removed | Pending |
| UI09 | Search incidents | Matching incidents displayed | Pending |
| UI10 | Filter incidents | Correct filtered results | Pending |
| UI11 | Dashboard statistics | Correct incident counts | Pending |
| UI12 | Empty form submission | Validation displayed | Pending |
| UI13 | Refresh authenticated page | Session retained | Pending |
| UI14 | Logout | Redirect to login | Pending |
| UI15 | Open protected page after logout | Access denied | Pending |

## 5. Code Quality Testing

Run the following commands from the frontend directory:

```bash
npm run lint
npm run build
```

| Test | Result |
|---|---|
| ESLint | Pending |
| Production build | Pending |

## 6. Testing Evidence

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Incident Management

![Incidents](screenshots/incidents.png)

### Create Incident

![Create Incident](screenshots/create-incident.png)

### Search and Filtering

![Filters](screenshots/search-filter.png)

### Validation

![Validation](screenshots/validation.png)

## 7. Known Limitations

- Automated cloud monitoring is not implemented.
- Organization-wide role-based access is not implemented.
- Automated test coverage is limited.
- Testing primarily uses manual API and browser-based verification.

## 8. Testing Summary

Total test cases executed: [Enter actual count]

Passed: [Enter actual count]

Failed: [Enter actual count]

Pending: [Enter actual count]

## 9. Conclusion

[Summarize the actual testing results and remaining limitations.]

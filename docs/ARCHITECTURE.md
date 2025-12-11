# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer                            │
│                  (Browser / Postman)                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway                              │
│                  (Express.js Server)                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Middleware Layer                                    │  │
│  │  - CORS, JSON parsing, Error handling               │  │
│  └──────────────────────────────────────────────────────┘  │
└────────┬───────────────────────────────┬───────────────────┘
         │                               │
         ▼                               ▼
    ┌─────────────┐            ┌──────────────────┐
    │   Routes    │            │   Controllers    │
    │             │            │                  │
    │ - Requests  │  ─────►    │ - Request Logic  │
    │ - Payment   │            │ - Payment Logic  │
    └─────────────┘            └────────┬─────────┘
                                        │
                                        ▼
                              ┌──────────────────┐
                              │    Models        │
                              │                  │
                              │ - Request Schema │
                              └────────┬─────────┘
                                       │
                                       ▼
                              ┌──────────────────┐
                              │   Database       │
                              │   (MongoDB)      │
                              └──────────────────┘
```

## Project Structure

```
yazd-building-permit/
├── src/
│   ├── server.js                 # Express app configuration
│   ├── controllers/
│   │   ├── requestController.js  # Request business logic
│   │   └── paymentController.js  # Payment business logic
│   ├── models/
│   │   └── Request.js            # Mongoose schema
│   ├── routes/
│   │   ├── requestRoutes.js      # Request endpoints
│   │   └── paymentRoutes.js      # Payment endpoints
│   ├── utils/                    # Helper functions
│   └── config/                   # Configuration files
├── docs/
│   ├── API.md                    # API documentation
│   └── ARCHITECTURE.md           # This file
├── .github/
│   ├── workflows/                # CI/CD workflows
│   └── ISSUE_TEMPLATE/           # Issue templates
├── .env.example                  # Environment template
├── .gitignore                    # Git ignore rules
├── package.json                  # Dependencies
├── README.md                     # Project overview
└── CONTRIBUTING.md              # Contribution guidelines
```

## Technology Stack

### Backend
- **Runtime**: Node.js 14+
- **Framework**: Express.js 5.x
- **Database**: MongoDB
- **ORM**: Mongoose

### DevTools
- **Development**: Nodemon
- **Linting**: (To be added)
- **Testing**: (To be added)
- **Version Control**: Git

### Deployment
- **Container**: Docker (optional)
- **CI/CD**: GitHub Actions
- **Hosting**: (To be configured)

## Data Flow

### Creating a Request (US1)

```
1. User submits form
   ↓
2. POST /api/requests
   ↓
3. requestController.createRequest()
   - Validate input
   - Calculate fees
   ↓
4. Request model saves to MongoDB
   ↓
5. Response with request ID
   ↓
6. Status: "ثبت اولیه" (Initial)
```

### Approving and Paying (US4)

```
1. Expert updates status via PATCH
   ↓
2. Status changes to "تایید شده"
   ↓
3. User initiates payment POST /api/pay/:id
   ↓
4. Validate request status
   ↓
5. Mark as isPaid = true
   ↓
6. Status changes to "پرداخت شده"
   ↓
7. Ready for permit issuance
```

## API Workflow

### Request Lifecycle

```
ثبت اولیه
    ↓
در حال بررسی (Expert reviews)
    ├─► نیاز به اصلاح (Rejected) ─────┐
    │                                 │
    ├─► تایید شده (Approved)          │
    │      ↓                          │
    │ در انتظار پرداخت (Awaiting payment)
    │      ↓                          │
    │ پرداخت شده (Paid)               │
    │      ↓                          │
    │ صدور جواز (Permit issued)       │
    │                                 │
    └─────────────────────────────────┘
                  (Re-submission)
         User can resubmit as new request
```

## Scrumban Implementation

### Board Management

```
Backlog ──► Ready ──► In Progress ──► Review ──► Done
                     (WIP: 3)
  - Define          - Approved       - Dev work    - PR      - Merged
  - Estimate        - Ready to dev   - Active      - Review  - Tested
  - Prioritize                       - Working     - QA      - Complete
```

### Release Planning

```
Release 0.1 (MVP)
├── US1: Register request
└── US2: View requests

Release 0.2
├── US3: Update status
└── Dashboard

Release 0.3
├── US4: Payment
└── US5: Issue permit

Release 1.0
├── Full UI
└── Complete docs
```

## Error Handling

All endpoints use consistent error response format:

```json
{
  "success": false,
  "message": "Human-readable error message",
  "error": "Detailed technical information"
}
```

## Security Considerations

- Input validation on all endpoints
- MongoDB injection prevention (via Mongoose)
- CORS enabled for authorized origins
- Environment variables for sensitive data
- Rate limiting (to be added)
- Authentication/Authorization (future)

## Performance Optimization

- Indexed MongoDB queries
- Async/await for non-blocking operations
- Error handling middleware
- Response compression (to be added)
- Caching strategies (to be added)

## Future Enhancements

1. **Authentication**: User login and JWT tokens
2. **Authorization**: Role-based access control (Owner, Expert, Officer)
3. **Real Payment**: Integration with payment gateway
4. **File Upload**: Document attachment for requests
5. **Notifications**: Email/SMS updates
6. **Advanced Filtering**: Complex query support
7. **Audit Log**: Track all changes
8. **API Rate Limiting**: Prevent abuse
9. **Webhook Support**: External system integration
10. **Batch Operations**: Bulk request processing

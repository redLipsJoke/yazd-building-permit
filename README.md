# Yazd Building Permit System

A Scrumban-based project management system for building permit requests in Yazd municipality.

## Project Overview

This system manages the lifecycle of building permit requests from initial submission to final approval.

## Tech Stack

- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)
- **Project Management**: Scrumban methodology
- **Version Control**: GitHub with feature branches

## User Stories

### US1 - Register Permit Request
As a property owner, I want to register a building permit request so that I can start the permit acquisition process.

### US2 - View Request List
As an expert, I want to view the complete list of requests so that I can select and review the appropriate request.

### US3 - Expert Review
As an expert, I want to change the status of a request so that the owner knows what stage the request is at.

### US4 - Pay Fees
As a property owner, I want to pay the fee online (fake payment) so that the request becomes active.

### US5 - Issue Final Permit
As a final officer, I want to issue the permit so that the owner can start construction.

## Scrumban Workflow

### Board Columns
- **Backlog**: All user stories
- **Selected for Sprint**: Items planned for current sprint
- **In Progress**: Active development (WIP limit: 3)
- **Review**: Code review phase
- **Done**: Completed and merged

### Sprint Structure
- Sprint duration: 1-2 weeks
- Sprint Planning: 15 minutes
- Daily Standup: 5 minutes
- Sprint Retrospective: End of each sprint

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/USERNAME/yazd-building-permit.git
cd yazd-building-permit

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Run the application
npm run dev
```

## Development Workflow

### Branch Naming Convention
- Feature: `feature/feature-name`
- Bug fix: `bugfix/bug-description`
- Chore: `chore/task-description`

### Commit Messages
Follow conventional commits:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation
- `chore:` for maintenance tasks

## API Endpoints

### Requests
- `POST /api/requests` - Register new permit request
- `GET /api/requests` - Get all requests
- `GET /api/requests/:id` - Get specific request
- `PATCH /api/requests/:id` - Update request status

### Payment
- `POST /api/pay/:id` - Process payment (fake)

## Release Plan

### Release 0.1 - MVP
- Register request
- View request list

### Release 0.2
- Status changes
- Simple dashboard

### Release 0.3
- Payment system (fake)
- Permit issuance

### Release 1.0
- Clean UI
- Complete documentation
- Full Scrumban + GitHub integration

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License.

# Contributing to Yazd Building Permit System

Thank you for contributing to this project! This document outlines the Scrumban workflow and contribution guidelines.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Scrumban Workflow](#scrumban-workflow)
3. [Branch Naming Convention](#branch-naming-convention)
4. [Commit Message Guidelines](#commit-message-guidelines)
5. [Pull Request Process](#pull-request-process)
6. [Code Review Guidelines](#code-review-guidelines)

## Code of Conduct

- Be respectful and constructive
- Focus on collaboration
- Welcome newcomers
- Maintain professional communication

## Scrumban Workflow

### Board Columns

Our GitHub Project board has the following columns:

1. **Backlog** - All user stories and tasks
2. **Ready** - Items approved by Product Owner, ready for development
3. **In Progress** - Active development (WIP limit: 3)
4. **Review** - Code review and testing
5. **Done** - Completed and merged

### Sprint Structure

- **Sprint Duration**: 1-2 weeks
- **Sprint Planning**: 15 minutes at sprint start
- **Daily Standup**: 5 minutes (review board status)
- **Sprint Review**: Demo completed work
- **Sprint Retrospective**: Improvement actions

### WIP Limits

- Maximum 3 items in "In Progress" at any time
- Only pull new work when you have capacity
- Help unblock items in "Review" before starting new work

## Branch Naming Convention

Use the following prefixes:

- `feature/` - New features (e.g., `feature/register-request`)
- `bugfix/` - Bug fixes (e.g., `bugfix/payment-calc`)
- `chore/` - Maintenance tasks (e.g., `chore/update-readme`)
- `docs/` - Documentation (e.g., `docs/api-guide`)

**Example:**
```bash
git checkout -b feature/expert-review
```

## Commit Message Guidelines

Follow conventional commits format:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, no logic change)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

**Examples:**
```
feat: add payment processing endpoint
fix: correct fee calculation for large areas
docs: update API documentation for requests
```

## Pull Request Process

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes

- Write clean, readable code
- Add comments for complex logic
- Follow existing code style

### 3. Test Your Changes

```bash
npm run dev
# Test the endpoints with curl or Postman
```

### 4. Commit Changes

```bash
git add .
git commit -m "feat: add your feature description"
```

### 5. Push to GitHub

```bash
git push --set-upstream origin feature/your-feature-name
```

### 6. Create Pull Request

- Use the PR template
- Link to related issue (e.g., "Closes #123")
- Add description and screenshots
- Request review from at least 1 team member

### 7. Address Review Comments

- Make requested changes
- Push updates to the same branch
- Re-request review when ready

### 8. Merge

- Wait for approval from reviewer(s)
- Ensure all CI checks pass
- Merge using "Squash and merge" or "Merge commit"

## Code Review Guidelines

### As a Reviewer

- Review within 24 hours
- Be constructive and specific
- Check for:
  - Code quality and readability
  - Test coverage
  - Documentation
  - Performance implications
  - Security issues

### As an Author

- Respond to all comments
- Don't take feedback personally
- Ask questions if feedback is unclear
- Mark conversations as resolved when addressed

## Definition of Ready (DoR)

Before moving a task to "Ready":

- [ ] User story is clearly defined
- [ ] Acceptance criteria are specified
- [ ] Story points estimated
- [ ] No blocking dependencies
- [ ] Product Owner approved

## Definition of Done (DoD)

Before moving a task to "Done":

- [ ] Code implemented and working
- [ ] Unit tests written and passing
- [ ] Code reviewed and approved
- [ ] Documentation updated
- [ ] PR merged to main branch
- [ ] No new warnings or errors
- [ ] Acceptance criteria met

## Labels

Use these labels for issues:

- `user-story` - User stories
- `bug` - Bug reports
- `enhancement` - Improvements to existing features
- `documentation` - Documentation updates
- `frontend` - Frontend-related work
- `backend` - Backend-related work
- `priority:high` - High priority
- `priority:medium` - Medium priority
- `priority:low` - Low priority
- `blocked` - Blocked by another issue
- `SP:1`, `SP:2`, `SP:3`, `SP:5`, `SP:8` - Story points

## Getting Help

- Ask questions in GitHub Discussions
- Tag relevant team members
- Check existing issues and documentation

## Development Setup

```bash
# Clone the repository
git clone https://github.com/USERNAME/yazd-building-permit.git
cd yazd-building-permit

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

Thank you for contributing! 🎉

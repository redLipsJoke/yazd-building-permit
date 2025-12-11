# Scrumban Process for Yazd Building Permit System

## Overview

This project uses **Scrumban** methodology - a hybrid of Scrum and Kanban that combines:
- **Scrum elements**: Sprint planning, time-boxed iterations, retrospectives
- **Kanban elements**: Continuous workflow, WIP limits, pull system

## Sprint Structure

### Sprint Duration
- **Length**: 1-2 weeks
- **Standard**: 2 weeks (14 days)

### Sprint Ceremonies

#### 1. Sprint Planning (15 minutes)
- **When**: Beginning of each sprint
- **Who**: Entire team + Product Owner
- **What**:
  - Review Product Backlog
  - Select items for sprint
  - Estimate story points
  - Assign to team members
  - Define sprint goal

**Checklist**:
- [ ] Backlog prioritized
- [ ] Items have acceptance criteria
- [ ] Story points estimated
- [ ] Team capacity considered
- [ ] Sprint goal defined

#### 2. Daily Standup (5 minutes)
- **When**: Every working day
- **Who**: All team members
- **Format**: Review GitHub Project Board
  - What's In Progress?
  - Any blockers?
  - Is WIP limit exceeded?

#### 3. Sprint Review (30 minutes)
- **When**: End of sprint
- **What**:
  - Demo completed work
  - Review pull requests merged
  - Get stakeholder feedback
  - Update Product Backlog based on feedback

#### 4. Sprint Retrospective (20 minutes)
- **When**: After Sprint Review
- **What**:
  - What went well?
  - What can improve?
  - Create action items
  - Commit to improvements next sprint

## Kanban Board

### Columns and WIP Limits

```
Backlog → Ready → In Progress → Review → Testing → Done
                     (WIP: 3)
```

| Column          | Meaning                 | WIP Limit | Entry Criteria                  |
| --------------- | ----------------------- | --------- | ------------------------------- |
| **Backlog**     | All user stories        | ∞         | Story defined, prioritized      |
| **Ready**       | Approved, ready to work | ∞         | Product Owner approval, DoR met |
| **In Progress** | Active development      | 3         | Developer has capacity          |
| **Review**      | Code review pending     | ∞         | PR created, tests passing       |
| **Testing**     | QA/Staging testing      | ∞         | Code review approved            |
| **Done**        | Completed & merged      | ∞         | All acceptance criteria met     |

### WIP (Work In Progress) Limit

**Why 3?**
- Prevents context switching
- Reduces multitasking
- Improves flow
- Ensures quality

**How to enforce**:
- Don't pull new work if In Progress has 3+ items
- Review column for blockers
- Help others finish before starting new work

## User Story Lifecycle

```
1. DEFINE
   ├─ Create Issue in GitHub
   ├─ Write acceptance criteria
   ├─ Add labels (frontend/backend/bug/enhancement)
   └─ Move to "Backlog"

2. ESTIMATE
   ├─ Team reviews story
   ├─ Add story points (1, 2, 3, 5, 8)
   ├─ Label: "SP:3"
   └─ Product Owner approves

3. SELECT FOR SPRINT
   ├─ During Sprint Planning
   ├─ Move to "Ready" column
   ├─ Assign to Milestone
   └─ Team commits

4. DEVELOP
   ├─ Create feature branch: feature/xxx
   ├─ Move to "In Progress"
   ├─ Push commits regularly
   ├─ Link PR: "Closes #123"
   └─ When done: move to "Review"

5. REVIEW
   ├─ Request code review
   ├─ Minimum 1 reviewer
   ├─ Address feedback
   ├─ Approved? → merge
   └─ Move to "Done"

6. DONE
   ├─ Merged to main
   ├─ Tests passing
   ├─ Acceptance criteria met
   └─ Ready for release
```

## Release Planning

### Release 0.1 - MVP (Sprint 1-2)
- **Goal**: Basic request management
- **Stories**:
  - US1: Register request
  - US2: View requests

### Release 0.2 (Sprint 3-4)
- **Goal**: Expert workflow
- **Stories**:
  - US3: Update status
  - Dashboard (simple)

### Release 0.3 (Sprint 5-6)
- **Goal**: Full workflow
- **Stories**:
  - US4: Payment (fake)
  - US5: Issue permit

### Release 1.0 (Sprint 7+)
- **Goal**: Production ready
- **Features**:
  - Clean UI
  - Complete documentation
  - Full Scrumban + GitHub setup

## GitHub Integration

### Labels (Scrumban)

**Priority**:
- `priority:high` - Critical
- `priority:medium` - Important
- `priority:low` - Nice to have

**Type**:
- `user-story` - Feature request
- `bug` - Defect
- `enhancement` - Improvement
- `documentation` - Docs
- `chore` - Maintenance

**Component**:
- `frontend` - UI/UX work
- `backend` - API/Database work

**Story Points**:
- `SP:1`, `SP:2`, `SP:3`, `SP:5`, `SP:8`

**Status**:
- `blocked` - Blocked by something
- `ready` - Ready to work
- `in-progress` - Currently working

### Branch Naming

```
feature/user-story-name     # New features
bugfix/bug-description       # Bug fixes
chore/task-description       # Maintenance
docs/documentation-topic     # Documentation
```

### Commit Messages

Follow conventional commits:

```
feat: add user registration endpoint
fix: correct fee calculation
docs: update API documentation
test: add request controller tests
chore: update dependencies
```

### Pull Requests

Template includes:
- Related issue: `Closes #123`
- Type of change
- Testing done
- Screenshots (if UI)
- Checklist completion

## Best Practices

### For Product Owner
- [ ] Keep backlog prioritized
- [ ] Write clear acceptance criteria
- [ ] Review completed work in Sprint Review
- [ ] Provide feedback promptly

### For Team Members
- [ ] Attend all ceremonies
- [ ] Keep tasks moving across board
- [ ] Communicate blockers early
- [ ] Review peers' code promptly
- [ ] Update board daily

### For Scrum Master
- [ ] Facilitate ceremonies
- [ ] Remove blockers
- [ ] Monitor WIP limits
- [ ] Track velocity
- [ ] Coach team on process

## Metrics & Reports

### Velocity
- Average story points completed per sprint
- Used for forecasting capacity
- Tracked in GitHub Milestones

### Burndown
- Story points remaining vs days left
- Visible in GitHub Project insights
- Shows sprint progress

### Cycle Time
- Average time from "Ready" to "Done"
- Indicates efficiency
- Target: < 3 days

### Lead Time
- From "Backlog" to "Done"
- Includes waiting time

## Tools & Commands

### Daily Workflow

```bash
# Start day - check board
open https://github.com/orgs/YOUR_ORG/projects/1

# Start work on a task
git checkout -b feature/task-name

# Commit changes
git commit -m "feat: add feature"
git push

# Create PR
gh pr create --title "Feature: ..." --body "Closes #123"

# End day - update board manually or via automation
```

## Common Scenarios

### WIP Limit Exceeded
1. Stop pulling new work
2. Help teammates finish current tasks
3. Unblock items in Review
4. Move completed work to Done

### Blocked Task
1. Add `blocked` label
2. Comment about blocking issue
3. Link to blocking task
4. Notify team immediately

### Scope Creep
1. Create new issue
2. Link to parent epic
3. Plan for next sprint
4. Don't add to current sprint

### Missed Deadline
1. Discuss in Retrospective
2. Review estimation
3. Identify root cause
4. Improve next sprint

## References

- GitHub Project: `/settings/pages`
- Board: `Projects` tab
- Issues: Search and filter
- Pull Requests: Code review workflow
- Milestones: Sprint tracking

## Questions?

- Check CONTRIBUTING.md
- Review docs/ folder
- Ask in team standup
- Comment on issues

---

**Last Updated**: December 2024
**Version**: 1.0

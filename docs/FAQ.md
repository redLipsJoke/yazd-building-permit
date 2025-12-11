# Frequently Asked Questions (FAQ)

## General Questions

### What is Scrumban?
Scrumban is a hybrid approach combining Scrum's structure with Kanban's continuous flow. It uses sprints for planning but manages work continuously with WIP limits.

### Why use Scrumban?
- **Structure from Scrum**: Clear goals, regular planning
- **Flexibility from Kanban**: Continuous delivery, WIP limits
- **Best of both**: Predictability + adaptability

### What's the project about?
A building permit management system for Yazd municipality. Manages requests from submission to final permit issuance.

---

## Getting Started Questions

### How do I set up locally?

```bash
git clone https://github.com/USERNAME/yazd-building-permit.git
cd yazd-building-permit
npm install
cp .env.example .env
npm run dev
```

### I don't have MongoDB installed. What do I do?

**Option 1**: Install locally
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Option 2**: Use cloud MongoDB
- Create account at mongodb.com/cloud
- Get connection string
- Update `.env` with `MONGODB_URI`

### What if I get "Address already in use" error?

Find and kill the process:
```bash
lsof -i :3000
kill -9 <PID>
```

Or change port in `.env`:
```
PORT=3001
```

---

## GitHub & Git Questions

### How do I create a branch?

```bash
git checkout -b feature/descriptive-name
```

Use these prefixes:
- `feature/` - New features
- `bugfix/` - Bug fixes
- `chore/` - Maintenance
- `docs/` - Documentation

### What's the naming convention?

```
feature/register-request    ✅ Good
feature/RegisterRequest     ❌ Bad (camelCase)
feature/register            ❌ Bad (too vague)
register-request            ❌ Bad (missing prefix)
```

### How do I commit changes?

```bash
git add .
git commit -m "feat: add registration endpoint"
git push origin feature/register-request
```

**Commit format**:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `refactor:` - Code reorganization

### How do I create a Pull Request?

```bash
gh pr create --title "Feature: ..." \
  --body "Closes #123" \
  --draft
```

Or use GitHub web interface.

**PR checklist**:
- [ ] Describe changes
- [ ] Link to issue: `Closes #123`
- [ ] Self-reviewed code
- [ ] Tests pass
- [ ] No new warnings

### My PR is conflicting with main. What do I do?

```bash
# Update your branch with latest main
git fetch origin
git rebase origin/main

# If conflicts, resolve them manually
# Then push force
git push --force-with-lease
```

### How do I delete a merged branch?

```bash
git branch -d feature/your-branch
git push origin --delete feature/your-branch
```

---

## Board & Sprint Questions

### What do the board columns mean?

| Column      | Status       | Action            |
| ----------- | ------------ | ----------------- |
| Backlog     | Not planned  | Choose for sprint |
| Ready       | Approved     | Start working     |
| In Progress | Being worked | Moving work       |
| Review      | PR open      | Get approval      |
| Done        | Complete     | Release           |

### Why is there a WIP limit of 3?

To prevent:
- Too many tasks at once
- Context switching
- Quality issues
- Bottlenecks

If In Progress has 3 tasks, wait before starting new work.

### When should I move cards on the board?

- **To In Progress**: When you start working
- **To Review**: When PR is created
- **To Done**: Only after merge to main

Update daily!

### How do I estimate story points?

```
1 point: Very simple, < 1 hour
2 points: Simple, 1-2 hours
3 points: Medium, 2-4 hours
5 points: Complex, half day
8 points: Very complex, full day+
```

Ask experienced team members if unsure.

---

## Ceremony Questions

### Sprint Planning (15 min)
- Review backlog priorities
- Select items for sprint
- Estimate points
- Assign work
- Define sprint goal

**When**: Start of sprint

### Daily Standup (5 min)
- Check board status
- Note blockers
- Any help needed?

**When**: Every working day

### Sprint Review (30 min)
- Demo completed work
- Get feedback
- Update backlog

**When**: End of sprint

### Sprint Retrospective (20 min)
- What went well?
- What to improve?
- Action items?

**When**: After Sprint Review

---

## Code & API Questions

### How do I test the API locally?

```bash
# Start server
npm run dev

# Test endpoint
curl http://localhost:3000/api/requests

# Create request
curl -X POST http://localhost:3000/api/requests \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "علی رضائی",
    "address": "یزد - خیابان امام",
    "area": 150
  }'
```

### Where's the API documentation?

See `docs/API.md` for full endpoint documentation.

### How are fees calculated?

```
Fee = Area (m²) × 100,000 Rials

Example:
150 m² × 100,000 = 15,000,000 Rials
```

### What are the request statuses?

- `ثبت اولیه` - Initial registration
- `در حال بررسی` - Under review
- `نیاز به اصلاح` - Needs revision
- `تایید شده` - Approved
- `در انتظار پرداخت` - Awaiting payment
- `پرداخت شده` - Paid
- `صدور جواز` - Permit issued
- `رد شده` - Rejected

---

## Issues & Labels Questions

### How do I create an issue?

1. Go to Issues tab
2. Click "New Issue"
3. Choose template (User Story, Bug, Enhancement)
4. Fill in details
5. Add labels
6. Submit

### What labels should I use?

**Type**:
- `user-story` - Feature
- `bug` - Defect
- `enhancement` - Improvement

**Priority**:
- `priority:high` - Critical
- `priority:medium` - Important
- `priority:low` - Nice to have

**Component**:
- `frontend` - UI work
- `backend` - API work

**Story Points**: `SP:1`, `SP:2`, `SP:3`, `SP:5`, `SP:8`

### How do I link PR to issue?

In PR description write:
```
Closes #123
```

When merged, issue auto-closes.

---

## Contribution & Review Questions

### What's Definition of Ready (DoR)?

Before work starts:
- [ ] Clear user story
- [ ] Acceptance criteria defined
- [ ] Story points estimated
- [ ] PO approved
- [ ] No blockers

### What's Definition of Done (DoD)?

Before merging:
- [ ] Code implemented
- [ ] Tests passing
- [ ] Code reviewed & approved
- [ ] Documentation updated
- [ ] Acceptance criteria met

### How do I review someone's PR?

1. Open PR
2. Review code changes
3. Leave comments on specific lines
4. Approve or request changes
5. If approved, merge (maintainer only)

**Review checklist**:
- [ ] Code quality
- [ ] Tests included
- [ ] No security issues
- [ ] Documentation updated
- [ ] Follows style guide

### Can I merge my own PR?

Only with at least 1 approval from another team member.

---

## Release Questions

### What's Release 0.1?

MVP with:
- Register requests
- View request list

### What's Release 1.0?

Full production system with:
- All user stories
- Complete UI
- Full documentation
- Scrumban fully implemented

---

## Troubleshooting

### Everything is broken. What do I do?

1. Check error message carefully
2. Search existing issues
3. Check docs/
4. Ask in team chat
5. Create GitHub issue with details

### How do I undo commits?

```bash
# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# View history
git log
```

### How do I sync with main branch?

```bash
git fetch origin
git rebase origin/main

# Or merge (creates merge commit)
git merge origin/main
```

---

## Still have questions?

- Check the docs/ folder
- Ask in team standup
- Comment on GitHub issue
- Chat with team members

**Happy coding!** 🚀

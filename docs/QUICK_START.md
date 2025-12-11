# Quick Start Guide

## For New Team Members

### 1. Clone the Repository

```bash
git clone https://github.com/USERNAME/yazd-building-permit.git
cd yazd-building-permit
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set up Environment

```bash
cp .env.example .env
# Edit .env with your MongoDB connection string
```

### 4. Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

### 5. Test the API

```bash
# Create a request
curl -X POST http://localhost:3000/api/requests \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "علی رضائی",
    "address": "یزد - خیابان امام",
    "area": 150
  }'

# Get all requests
curl http://localhost:3000/api/requests
```

## Working on a Feature

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes

Edit files, write code, commit regularly:

```bash
git add .
git commit -m "feat: description of changes"
```

### 3. Push to GitHub

```bash
git push --set-upstream origin feature/your-feature-name
```

### 4. Create a Pull Request

```bash
gh pr create --title "Feature: your title" \
  --body "Closes #123" \
  --draft
```

Or use GitHub web interface.

### 5. Address Review Comments

Make changes and push to same branch:

```bash
git add .
git commit -m "fix: address review comments"
git push
```

### 6. Merge

Once approved, merge the PR:

```bash
gh pr merge --merge
```

## Daily Workflow

### Morning

1. Check Slack/Email for updates
2. Update GitHub Project board status
3. Review daily standup notes
4. Check for blockers

### During Day

1. Work on assigned tasks
2. Commit and push regularly
3. Review team members' PRs
4. Communicate blockers
5. Update board as you progress

### Evening

1. Push final changes
2. Update board
3. Prepare for next day
4. Document progress/blockers

## GitHub Project Board Usage

### Moving Tasks

1. Click on the card
2. Drag to new column
3. Or use menu dropdown

### Columns

- **Backlog**: Not started
- **Ready**: Approved, can start
- **In Progress**: Currently working (max 3)
- **Review**: Awaiting code review
- **Done**: Completed and merged

### Best Practices

- Move card when you start work
- Move to Review when PR created
- Move to Done only after merge
- Update regularly (at least daily)

## Common Commands

```bash
# View current status
git status

# See branches
git branch -a

# Switch branches
git checkout feature/name

# Update from main
git pull origin main

# Push changes
git push

# Create PR
gh pr create

# List PRs
gh pr list

# Merge PR
gh pr merge

# Delete branch
git branch -d feature/name
git push origin --delete feature/name
```

## Asking for Help

1. **Comment on Issue**: Add comment with question
2. **Comment on PR**: Ask during review
3. **Team Chat**: Slack or email team
4. **Standup**: Ask during daily meeting
5. **Check Docs**: Review docs/ folder first

## Resources

- **API Docs**: `docs/API.md`
- **Architecture**: `docs/ARCHITECTURE.md`
- **Contributing**: `CONTRIBUTING.md`
- **Scrumban**: `docs/SCRUMBAN_PROCESS.md`
- **README**: `README.md`

## Troubleshooting

### MongoDB Connection Error

```
❌ MongoDB connection error: connect ECONNREFUSED

Solution:
1. Ensure MongoDB is running locally
   brew services start mongodb-community
   
2. Or update MONGODB_URI in .env
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
```

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::3000

Solution:
1. Kill process using port 3000
   lsof -i :3000
   kill -9 <PID>
   
2. Or change port in .env
   PORT=3001
```

### Git Merge Conflict

```
Conflict in file.js

Solution:
1. Open file and find conflict markers
2. Choose which changes to keep
3. Remove conflict markers
4. Stage and commit

git add file.js
git commit -m "fix: resolve merge conflict"
```

## Next Steps

1. Join GitHub organization
2. Get added to project
3. Read CONTRIBUTING.md
4. Pick a task from "Ready"
5. Move it to "In Progress"
6. Create feature branch
7. Start coding!

---

**Questions?** Ask in team standup or comment on GitHub issues.

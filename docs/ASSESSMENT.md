# Technical Assessment: Task Management Platform

## Introduction

Welcome! You are joining a team that maintains a legacy **Task Management Platform** built with Angular 18. The previous team left behind significant technical debt, security vulnerabilities, and missing test coverage. Your job is to improve this codebase.

This assessment evaluates your ability to identify issues, fix bugs, and demonstrate senior-level engineering judgment -- skills directly relevant to the role.

## Time Limit

**45 minutes total.** You are NOT expected to fix everything. Prioritize based on impact and severity.

## Setup

```bash
npm install
npm start
```

This starts both the Angular app (http://localhost:4200) and the mock API (http://localhost:3001).

**Login credentials:** `admin` / `admin123`

> Note: The mock API uses json-server. Authentication is simulated -- the app stores a fake JWT token.

---

## Task 1: Bug Fixes & Security Audit (30 minutes)

### Part A: Bug Fixes

The application has several bugs. Find and fix as many as you can.

For each bug you find, briefly document in a `FINDINGS.md` file:
- **Location** (file path)
- **What's wrong** (one sentence)
- **Fix applied** (one sentence)

### Part B: Security Audit

Perform a security review of the codebase. In the same `FINDINGS.md` file, list each vulnerability you find with:
- **Location** (file path)
- **Severity** (Critical / High / Medium / Low)
- **Description** (one sentence)

Fix the **Critical** and **High** severity issues. You may leave Medium/Low as documented only.

---

## Task 2: Code Review (15 minutes)

Open `docs/CODE_REVIEW_EXERCISE.md`. It contains a simulated Pull Request diff introducing a "Task Export" feature.

Review the PR as if it were submitted by a teammate. Write your comments inline in the file, identifying:
- Bugs or logic errors
- Security concerns
- Anti-patterns or code quality issues
- Missing tests

Be specific and constructive -- explain *why* something is a problem and suggest a fix.

---

## Deliverables

1. **Your code changes** -- committed with meaningful commit messages
2. **FINDINGS.md** -- your bug fixes and security findings (single file)
3. **CODE_REVIEW_EXERCISE.md** -- with your inline review comments
4. **SOLUTION_NOTES.md** (optional) -- documenting your approach, trade-offs, and what you would do with more time

## Evaluation Criteria

- **Correctness** of bug fixes
- **Depth** of security analysis
- **Thoroughness** of code review
- **Communication** -- clear, concise explanations

Good luck!

# Technical Assessment: Task Management Platform

## Introduction

Welcome! You are joining a team that maintains a legacy **Task Management Platform** built with Angular 18. The previous team left behind significant technical debt, security vulnerabilities, and missing test coverage. Your job is to improve this codebase.

This assessment evaluates your ability to identify issues, fix bugs, refactor code, and demonstrate senior-level engineering judgment -- skills directly relevant to the role.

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

## Task 1: Bug Fixes & Security Audit (20 minutes)

### Part A: Bug Fixes
The application has several bugs. Find and fix as many as you can.

For each bug you find, document:
- **Location** (file path and line number)
- **Description** (what's wrong)
- **Root Cause** (why it happens)
- **Fix** (what you changed)

### Part B: Security Audit
Perform a security review of the codebase. Identify vulnerabilities, assess their severity (Critical / High / Medium / Low), and fix the Critical and High ones.

Create a `SECURITY_FINDINGS.md` file in the project root documenting all findings.

---

## Task 2: Refactoring (15 minutes)

The codebase contains several anti-patterns and code quality issues. Choose the **two most impactful areas** and refactor them.

For each refactoring:
- Explain what was wrong (which principle was violated)
- Explain your approach and reasoning
- Ensure existing functionality is preserved

**Hint:** Pay attention to how RxJS observables are used and how errors are handled.

---

## Task 3: Code Review (10 minutes)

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
2. **SECURITY_FINDINGS.md** -- your security audit report
3. **CODE_REVIEW_EXERCISE.md** -- with your inline review comments
4. **SOLUTION_NOTES.md** (optional) -- documenting your approach, trade-offs, and what you would do with more time

## Evaluation Criteria

- **Correctness** of bug fixes
- **Depth** of security analysis
- **Quality** of refactoring (SOLID principles, clean code)
- **Thoroughness** of code review
- **Communication** -- clear explanations and documentation

Good luck!

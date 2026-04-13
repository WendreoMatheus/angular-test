# Evaluation Rubric (Interviewer Only)

> **DO NOT share this file with candidates.**

## Scoring Overview

| Category | Weight | Max Points |
|---|---|---|
| Bug Fixes | 30% | 30 |
| Security Audit | 35% | 35 |
| Code Review | 35% | 35 |
| **Total** | **100%** | **100** |

---

## Task 1A: Bug Fixes (30 points)

| Bug ID | Location | Issue | Points |
|---|---|---|---|
| B1 | `shared/components/pagination/pagination.component.ts` | `Math.floor` should be `Math.ceil` -- last page unreachable | 6 |
| B2 | `core/guards/auth.guard.ts` | Guard always returns `true` -- unauthenticated users can access protected routes | 8 |
| B3 | `features/tasks/services/task.service.ts` | `updateTask()` uses `http.post()` instead of `http.put()` | 6 |
| B4 | `features/auth/login/login.component.spec.ts` | Wrong assertions -- `toBe('Login failed')` vs actual message, `toBeTruthy()` vs `toBeFalsy()` | 5 |
| B5 | `features/tasks/task-form/task-form.component.ts` | Form not reset after submission -- potential duplicate submits | 5 |

**Scoring:**
- 5/5 bugs found and fixed correctly: 30 points
- 4/5: 24 points
- 3/5: 18 points
- 2/5: 12 points
- 1/5: 6 points

---

## Task 1B: Security Audit (35 points)

| Vuln ID | Severity | Location | Issue | Points |
|---|---|---|---|---|
| A1 | High | `core/services/auth.service.ts` | JWT stored in `localStorage` -- vulnerable to XSS exfiltration | 7 |
| A2 | High | `shared/components/header/header.component.html` | `[innerHTML]` with unsanitized user data -- XSS vector | 7 |
| A3 | Critical | `features/auth/login/login.component.ts` | Password exposed in URL query parameters | 8 |
| A4 | Medium | `environments/environment.ts` | API key hardcoded in source code | 5 |
| A5 | Medium | `shared/validators/custom-validators.ts` | ReDoS vulnerability in email regex | 3 |
| A6 | High | `features/users/user-profile/user-profile.component.html` | Sensitive data (passwordHash, SSN) displayed in UI | 5 |

**Bonus (up to 3 points):**
- Notes that A6 is also a backend concern (API shouldn't return sensitive fields): +2
- Mentions httpOnly cookies as alternative to localStorage: +1

**Scoring:**
- Finds 5-6 and correctly assesses severity: 30-35
- Finds 4: 22-28
- Finds 3: 16-20
- Finds 2: 10-14
- Finds 1 or 0: 0-6

---

## Task 2: Code Review (35 points)

The CODE_REVIEW_EXERCISE.md contains **5 planted issues**.

| Issue # | What to Catch | Points |
|---|---|---|
| 1 | Silent error catching returning empty array | 7 |
| 2 | Unsubscribed observable / missing cleanup | 7 |
| 3 | `any` type usage (3 places) | 7 |
| 4 | Hardcoded API URL instead of environment config | 7 |
| 5 | No unit tests in the PR | 7 |

**Scoring per issue:**
- Catches issue: 3 points
- Provides constructive suggestion for fix: 4 points

---

## Final Scoring

| Score | Recommendation | Notes |
|---|---|---|
| 85-100 | **Strong Hire** | Senior level confirmed |
| 70-84 | **Hire** | Solid skills, minor gaps acceptable |
| 55-69 | **Borderline** | Consider for mid-level role |
| Below 55 | **No Hire** | Does not meet senior requirements |

## Bonus Indicators (qualitative, no points)

These don't add to the score but indicate exceptional candidates:
- Mentions OnPush change detection as a performance improvement
- Notes the `trackBy` missing in `ngFor`
- Identifies the nested subscribes anti-pattern in `task-detail.component.ts`
- Notes that the error interceptor swallows all errors silently
- Points out that `app.routes.ts` has no lazy loading
- Notes that `api.service.ts` is a God Service violating SRP
- Suggests using Angular signals where appropriate
- Writes additional unit tests beyond what was asked

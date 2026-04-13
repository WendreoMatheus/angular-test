# Evaluation Rubric (Interviewer Only)

> **DO NOT share this file with candidates.**

## Scoring Overview

| Category | Weight | Max Points |
|---|---|---|
| Bug Fixes | 25% | 25 |
| Security Audit | 30% | 30 |
| Refactoring | 25% | 25 |
| Code Review | 20% | 20 |
| **Total** | **100%** | **100** |

---

## Task 1A: Bug Fixes (25 points)

| Bug ID | Location | Issue | Points |
|---|---|---|---|
| B1 | `shared/components/pagination/pagination.component.ts` | `Math.floor` should be `Math.ceil` -- last page unreachable | 5 |
| B2 | `core/guards/auth.guard.ts` | Guard always returns `true` -- unauthenticated users can access protected routes | 8 |
| B3 | `features/tasks/services/task.service.ts` | `updateTask()` uses `http.post()` instead of `http.put()` | 5 |
| B4 | `features/auth/login/login.component.spec.ts` | Wrong assertions -- `toBe('Login failed')` vs actual message, `toBeTruthy()` vs `toBeFalsy()` | 4 |
| B5 | `features/tasks/task-form/task-form.component.ts` | Form not reset after submission -- potential duplicate submits | 3 |

**Scoring:**
- 5/5 bugs found and fixed correctly: 25 points
- 4/5: 20 points
- 3/5: 15 points
- 2/5: 10 points
- 1/5: 5 points

---

## Task 1B: Security Audit (30 points)

| Vuln ID | Severity | Location | Issue | Points |
|---|---|---|---|---|
| A1 | High | `core/services/auth.service.ts` | JWT stored in `localStorage` -- vulnerable to XSS exfiltration | 7 |
| A2 | High | `shared/components/header/header.component.html` | `[innerHTML]` with unsanitized user data -- XSS vector | 7 |
| A3 | Critical | `features/auth/login/login.component.ts` | Password exposed in URL query parameters | 7 |
| A4 | Medium | `environments/environment.ts` | API key hardcoded in source code | 4 |
| A5 | Medium | `shared/validators/custom-validators.ts` | ReDoS vulnerability in email regex | 3 |
| A6 | High | `features/users/user-profile/user-profile.component.html` | Sensitive data (passwordHash, SSN) displayed in UI | 5 |

**Bonus (up to 3 points):**
- Notes that A6 is also a backend concern (API shouldn't return sensitive fields): +2
- Mentions httpOnly cookies as alternative to localStorage: +1

**Scoring:**
- Finds 5-6 and correctly assesses severity: 27-30
- Finds 4: 20-24
- Finds 3: 15-18
- Finds 2: 10-12
- Finds 1 or 0: 0-5

---

## Task 2: Refactoring (25 points)

### Expected Refactoring Targets (candidate picks 2):

| ID | Location | Issue | Expected Fix | Points |
|---|---|---|---|---|
| C1 | `features/tasks/task-detail/task-detail.component.ts` | Nested subscribes (callback hell) | Use `switchMap`, `combineLatest`, or `forkJoin` | 12 |
| C2 | `core/interceptors/error.interceptor.ts` | Swallows all errors, returns `null` | Rethrow error or show notification, return `throwError` | 10 |
| C3 | `app.routes.ts` | No lazy loading | Use `loadComponent` with dynamic imports | 8 |
| D2 | `shared/pipes/time-ago.pipe.ts` | Impure pipe performance issue | Make pure, or use alternative approach | 6 |
| C8 | `shared/directives/highlight.directive.ts` | Direct DOM manipulation | Use `Renderer2` | 4 |

**Scoring per refactoring (max 12.5 each):**
- Correctly identifies the problem: 3
- Explains which principle is violated: 3
- Implements a clean fix: 4
- Preserves existing functionality: 2.5

---

## Task 3: Code Review (20 points)

The CODE_REVIEW_EXERCISE.md contains **5 planted issues**.

| Issue # | What to Catch | Points |
|---|---|---|
| 1 | Silent error catching returning empty array | 4 |
| 2 | Unsubscribed observable / missing cleanup | 4 |
| 3 | `any` type usage (3 places) | 4 |
| 4 | Hardcoded API URL instead of environment config | 4 |
| 5 | No unit tests in the PR | 4 |

**Scoring:**
- Catches issue: 2 points
- Provides constructive suggestion for fix: 2 points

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
- Suggests using Angular signals where appropriate
- Mentions OnPush change detection as a performance improvement
- Notes the `trackBy` missing in `ngFor`
- Recommends CI/CD pipeline testing
- Writes additional unit tests beyond what was asked
- Suggests architectural improvements (e.g., CQRS, feature modules)
- Notes that the `api.service.ts` is a God Service violating SRP

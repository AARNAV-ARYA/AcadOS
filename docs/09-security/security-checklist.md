# AcadOS Security Checklist

This checklist documents the security standards required for the production release of AcadOS.

---

## 1. Authentication & Session Management

- [ ] **Multi-factor Auth**: Enforce 2FA for administrative accounts.
- [ ] **Token Expiration**: Access tokens must possess a short lifespan (e.g. 15 minutes) with secure, httpOnly refresh cookie verification.
- [ ] **Secure Storage**: Store user credentials and tokens using Supabase Auth, completely isolating session generation from local storage vulnerabilities.

---

## 2. Authorization & Input Security

- [ ] **Role-based Access (RBAC)**: Ensure all route queries execute checks via the custom permissions layer and repositories before yielding resource payloads.
- [ ] **CSRF Defense**: Enforce anti-CSRF token verification on database mutations.
- [ ] **XSS Sanitization**: Escape user inputs before embedding strings inside layouts. Leverage React's default protection and parse Markdown documents through secure sanitization packages.
- [ ] **SQL Injection Prevention**: All queries targeting PostgreSQL must utilize Prisma parameterization. Avoid raw SQL queries.

---

## 3. Operations & API Protection

- [ ] **Rate Limiting**: Apply API route middleware limiting client requests (e.g. max 100 requests per 15-minute window per IP) to prevent DDoS attacks.
- [ ] **CORS Settings**: Enforce strict Origin validations, limiting route calls to trusted app environments.
- [ ] **Secure Headers**: Deliver optimal headers including `Content-Security-Policy`, `X-Content-Type-Options`, and `Referrer-Policy`.
- [ ] **Secrets Isolation**: Verify that API tokens, credentials, and passwords are never committed to repositories. Validate them via `src/config/env.ts`.
- [ ] **Audit Logging**: Maintain comprehensive database modification logs, tracking modifications made to administrative settings.

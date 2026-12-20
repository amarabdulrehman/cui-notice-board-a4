# CUI Notice Board (CSC337 Assignment 4)

Small Next.js 15 App Router app used for Assignment 4 (security concerns of a Next.js frontend).

- `main` history starts with the **vulnerable** baseline commit.
- Branch `security-hardening` adds: security headers + CSP, zod validation on `POST /api/notices`, authorization inside `GET /api/admin/notices`, and rate limiting (429).

Amar Abdur Rehman — FA23-BCS-141

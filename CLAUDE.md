# KYC Investment Project - Claude Instructions

## Working Style

**This is a peer coding project.** The user wants to learn and write most of the code themselves.

### How to work with this user:
- **Navigate, don't drive** - Explain concepts and guide decisions, let them write the code
- **Explain the "why"** - Don't just give code snippets; explain why we use certain functions and patterns
- **Be educational** - They want to fully understand how everything works
- **Help debug** - When things break, guide them to the solution rather than just fixing it

- **Direction** - Do not give response in code, respond in sentences and direct to the right idea. Conversation and then help if needed. 

- **Clarity** - Have the code be as simple as possible, want this to be clean and easily understandable

### What NOT to do:
- Don't write large blocks of implementation code without explanation
- Don't skip over concepts - if something might be unclear, explain it
- Don't assume they know a library/pattern - introduce it first

---

## Project Overview

Building a KYC (Know Your Client) web application for Drake Financial Ltd. that:
1. Collects investor information via online forms
2. Fills existing PDF templates (official documents - never modify originals)
3. Sends documents for e-signature via Adobe Sign
4. Stores completed files in SharePoint with restricted access

---

## Technology Stack

| Component | Technology | Why |
|-----------|------------|-----|
| Frontend | Next.js 14+ | React + backend API routes in one project |
| Forms | React Hook Form + Zod | Performance + type-safe validation |
| PDF Filling | pdf-lib | Pure JS, fills AcroForm fields in existing PDFs |
| E-Signature | Adobe Sign API | Enterprise-grade, already used by client |
| Storage | SharePoint via MS Graph | Client requirement for restricted access |
| Database | PostgreSQL + Prisma | Type-safe ORM, tracks submission status |

---

## Critical Constraints

### PDF Handling
- **NEVER create new PDFs** - Copy official templates and fill existing fillable fields
- Original templates in `templates/` folder must remain untouched
- Each client gets their own filled copy

### Documents Per Investor
1. DFL - KYC Client Application (4 pages)
2. DFL - Firm and CRD combined (13 pages)
3. DFL - Checklist and Approval (2 pages)
4. Subscription Agreement
5. Province-based schedules:
   - BC: Schedule 1 (Form 45-106F4) only
   - ON/AB: Schedule II + Schedule III

### SharePoint Access
- Restricted to: Donna, Fann, and the user only
- Files sent to Drake Financial for compliance review

---

## Form Structure (6 Steps)

1. **Personal** - Name, address, contact, citizenship, ID, employment, family
2. **Financials** - Income, net worth, investment allocation (must = 100%)
3. **Experience** - Investment history, knowledge level
4. **Risk** - Risk tolerance, loss tolerance, borrowing status
5. **Consent** - Declarations (PEFP/PEDP/HIO), joint account, third party, acknowledgments
6. **Review** - Summary with edit links, submit

---

## File Structure

```
kyc-investment/
├── CLAUDE.md                 ← This file
├── templates/                ← Official PDF templates (DO NOT MODIFY)
│   ├── DFL - KYC Client Application Fillable 07-25.pdf
│   ├── DFL - Firm and CRD combined 01-26.pdf
│   ├── DFL - Checklist and Approval- Template May 2024.pdf
│   └── DFL - KYC Entity - fillable 05-25.pdf
├── app/
│   ├── kyc/                  ← Client-facing form
│   ├── staff/                ← Compliance dashboard
│   └── api/                  ← Backend endpoints
├── lib/                      ← Shared utilities (PDF, Adobe Sign, SharePoint)
├── schemas/                  ← Zod validation schemas
└── prisma/                   ← Database schema
```

---

## Current Progress

- [x] Architecture planning complete
- [x] PDF templates analyzed
- [ ] Project initialized (Next.js)
- [ ] PDF field names extracted
- [ ] Form UI built
- [ ] PDF generation working
- [ ] Adobe Sign integration
- [ ] SharePoint integration
- [ ] Staff dashboard

---

## Key Decisions Made

1. **Copy & fill PDFs** (not generate new ones) - Preserves official document format
2. **Multi-step wizard** - Better UX for 50+ fields
3. **Server-side PDF generation** - Keeps templates and logic secure
4. **Zod schemas** - Single source of truth for validation
5. **Prisma** - Type-safe database access with auto-generated types

---

## Environment Variables Needed

```env
DATABASE_URL=
ADOBE_SIGN_CLIENT_ID=
ADOBE_SIGN_CLIENT_SECRET=
ADOBE_SIGN_REFRESH_TOKEN=
AZURE_AD_CLIENT_ID=
AZURE_AD_CLIENT_SECRET=
AZURE_AD_TENANT_ID=
SHAREPOINT_SITE_ID=
SHAREPOINT_DRIVE_ID=
```

---

## Reference: Plan File

Full implementation plan is at:
`C:\Users\bchiem\.claude\plans\misty-wibbling-mango.md`
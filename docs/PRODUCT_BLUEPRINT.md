# M365 GPT — Product Blueprint

## Vision
One product with two equally important routes: **Solve work problems** and **Build your skills**. Support uses evidence-first diagnosis and change-control; education uses Learn → guided simulation → best practices → scenario interview. A third route handles future cybersecurity practice and cross-service architect cases.

## User roles
- Beginner/IT help desk (L1): vocabulary, client issues, guided diagnostic steps.
- M365 administrator (L2): workload troubleshooting, read-only scripts and escalation.
- Senior engineer (L3): hybrid identity, migration, compliance, complex fault isolation.
- Solution architect: dependency diagrams, governance, risk, migration and security design.
- Cybersecurity learner: IAM, Zero Trust, phishing, Defender, incident response.

## Coverage inventory and status
Catalog: tenant/admin, Entra, Conditional Access, Exchange Online/Hybrid, Outlook, Teams, SharePoint, OneDrive, Intune, Windows 365, Defender for Office, Defender XDR, Purview, Graph/PowerShell, Copilot, Power Platform, Viva, Planner/To Do, Forms/Bookings, migrations and cybersecurity basics.

**Authored:** 16 starter modules; 10 incident playbooks; 12 script examples. **Planned:** courses for every other catalog area, additional depth at all levels, true sandbox labs and interview evaluation.

## Phases
**Phase 0 — This package:** static, portable, free starter. No LLM/API key/tenant access needed. A knowledge-based support finder is not generative AI. Progress is local.

**Phase 1 — Authentic learning depth:** create 4-level curricula per workload; author 10+ scenarios per service; include objectives, clear preconditions, fake datasets, command outputs, troubleshooting forks, expected results, and validation. Peer-review against Microsoft Learn and record `last_verified_at` per article.

**Phase 2 — AI assist:** model provider via secured backend, retrieval from versioned vendor-backed content, citations, groundedness checks, cost ceiling, clear uncertainty, sensitive-data redaction, moderation and evaluation dataset. No API calls from browser containing secret keys.

**Phase 3 — Safe Microsoft integration:** opt-in Entra sign-in, **delegated read permissions** by default and admin-controlled scopes. Read-only diagnostics first, tenant boundary isolation, consent UI, user authorization, audit trail, encryption and expiration. No enterprise content may train unrelated public models without a governed choice. Approval for *each* planned write, with diff, impact, rollback, and reauthentication as appropriate. Never self-upgrade permissions.

**Phase 4 — Labs and interviews:** ephemeral fake-tenant datasets, interactive admin UI and simulated logs/Graph responses; assessment rubrics with independent scoring of investigation, safety, remediation, and communication. Live-lab provisioning only after a safe dedicated sandbox strategy and budget.

**Phase 5 — Enterprise readiness:** tenancy, RBAC, quotas, rate limits, billing controls, audit, accessibility, knowledge-owner review and security evaluation.

## Data model for a curriculum unit
- id, service, skill level, objective, prerequisites, required-license, last-reviewed date
- lesson, glossary, official-source URL, practical incident story
- safe lab setup, simulated evidence, tasks, answer/rubric, cleanup
- best practices, common mistakes and escalation conditions
- interview questions at beginner/L2/L3/architect levels, rubric and suggested answer

## Agent reasoning contract
For support: ask affected population, error/correlation ID, workload, timestamp and reproduction; check service health; choose the least destructive evidence test; explain how evidence changes hypothesis; show read-only commands plus assumptions; offer remediation with approval and test plan; document validation/rollback. Never claim live data.

## Monetization & deployment
Starter can run from `index.html` or GitHub Pages in a **public repository** at zero hosting cost. The static site has no real AI. AI and live graph operations need a proper backend, and model queries/tenants incur potential cloud, license or inference costs. Free services can change availability, sleep, or restrict storage; avoid promising a permanently free production-grade AI agent.

## Launch success criteria
- 100% of commands classified read-only vs write, with safety instructions.
- Support playbooks linked to trustworthy documentation, with explicit limitations.
- Users can complete a module and lab in a mobile browser.
- Security decisions tested against scenarios for risky permission requests, destructive actions, bypassing holds, and hallucinated tenant access.
- Accessibility keyboard and mobile navigation tests pass.

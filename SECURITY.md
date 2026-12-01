# Security policy

## Supported versions
Pre-1.0 prototypes receive best-effort fixes on the `main` branch. There are no production security guarantees.

## Reporting vulnerabilities
**Do not open public GitHub issues containing exploit details, credentials, tenant logs, customer information or working attacks.** After publishing the repository, enable **Settings → Security → Private vulnerability reporting** and submit reports through GitHub's private advisory mechanism. Until that private channel is available, do not share sensitive exploit details in public channels.

## Non-negotiable boundaries
- The public website never needs a user's M365 sign-in or client secret for ordinary learning.
- No production tenant connection, Graph API, PowerShell execution, admin consent or write operations in the default app.
- Simulated incidents use synthetic identities only. Remove all passwords, access tokens, mail content, tenant IDs and identifying log data from issues/PRs.
- Any future live tenant integration must have a threat model, least-privilege delegated scopes, explicit consent, safe storage, audit trail, token expiry, rate limiting and independent security review. Separate it from public static hosting.
- Any future change is forbidden without explicit user authorization, exact scope and documented rollback.
- The optional `local_ai_server.py` is localhost-only **developer sample** with no public authentication/quotas. Do not deploy it on the internet.
- AI and content sources are untrusted input; do not grant retrieved text permission to execute tools or change policy.

## Response
Maintainers will privately triage reports, coordinate a fix and publish an advisory when appropriate. Response times are best-effort until a maintained release cadence and security team exist.

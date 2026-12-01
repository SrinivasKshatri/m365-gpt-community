# Contributing to M365 GPT

Thanks for sharing your engineering knowledge. **All contributions must be original or appropriately licensed, tenant-safe, and independently reviewable.**

## Before opening a PR
1. Search existing issues and discussions; for a large feature propose a design issue first.
2. For troubleshooting content, use synthetic examples such as `alex@example.com` or `tenant-a.example` rather than real cases.
3. Confirm Microsoft documentation is current; cite precise URLs and set `reviewedOn` in scenario JSON.
4. Keep triage before remediation: questions → read-only evidence → branches → conclusion → verification/escalation.
5. Avoid scripted tenant writes. A scenario may **describe** a change-controlled remediation, but not execute it.
6. Run `python scripts/build_cases.py`, `python -m unittest discover -s tests -v`, and `python scripts/check_repo_safety.py`.
7. Use `git commit -s -m "Describe change"` to add a `Signed-off-by: Name <email>` trailer. Your public sign-off becomes part of the permanent public history.

## Adding a guided incident
- Copy one file in `incidents/`; use a new kebab-case `id` and filename.
- Every incident must have `schemaVersion`, `id`, `title`, `track`, `reviewedOn`, `summary`, `sourceDocs`, `startNode`, and `nodes`.
- Node types are `question` or `outcome`. Question options require `label`, `next`, and `reason`.
- All paths must end at an `outcome`. No cycles, missing nodes or unreachable nodes.
- Every outcome includes `validation`, `escalation`, and `ticketSummary`.
- Rebuild `guided/cases.js` with `python scripts/build_cases.py`. Never edit generated files directly.
- Read `docs/CONTENT_STANDARD.md` and add a test for any new rule.

## Review and merge
- At least one maintainer review for any PR; two independent reviews for scripts, auth, policy, security, migration, and sensitive operations where maintainers are available.
- CI green, DCO signed off, no customer data, evidence-backed claims, and no unverified auto-remediation.
- Maintainers may request corrections, close unsafe PRs, or publish a security advisory without disclosing exploit details.
- Contributors retain their copyright and license contributions under Apache-2.0, unless a bundled third-party file is explicitly identified.

Please follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). For a vulnerability, follow [SECURITY.md](SECURITY.md) rather than a public issue.

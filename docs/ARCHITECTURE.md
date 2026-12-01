# Architecture v0.2 — no backend required

```
Browser (GitHub Pages or local HTTP server)
  ├─ app.js + data.js + content.json       pre-existing academy, catalog, support lookup
  └─ guided/index.html
       ├─ guided/engine.js                  deterministic decision tree, notes and export
       └─ guided/cases.js                   generated from reviewed JSON files

incidents/*.json → scripts/build_cases.py → guided/cases.js
                   └─ tests and offline GitHub Actions validation
```

No cookies, login, database, analytics, tracking pixels, Microsoft Graph permissions, production PowerShell execution, model inference or tenant connection are needed for the default release. Academy progress in the older starter is browser-local only. Incident notes in the guided workflow are only held in that page's memory until refresh; exported Markdown files remain on the user's device.

The optional `local_ai_server.py` is a **development-only** localhost example from v0.1. It is not part of static deployment and lacks public authentication and rate limits. Do not expose it on a network.

## Future architecture (not implemented)
- Retrieval layer with independently reviewed content snapshots and visible source dates.
- Adapter interface for user-supplied local models and optional APIs; avoid forcing subscription fees.
- Strict read-only delegated Graph diagnostic extensions in a separately audited service; opt-in per tenant.
- Isolated simulated lab runner with synthetic datasets. No student code runs against live tenants.
- Optional signed community scenario packs, threat modeling, audit logging and privacy controls.

## Content portability
Raw scenarios are plain JSON and can be consumed by any frontend or self-hosted implementation. Browser engine consumes generated JavaScript for local-file use without fetch or a server.

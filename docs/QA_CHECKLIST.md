# QA and release acceptance checklist (v0.2.0-alpha)

## Automated checks (included in repository)
- `python scripts/build_cases.py --check` — generated browser bundle matches validated JSON.
- `python -m unittest discover -s tests -v` — content counts, no mutation scripts, scenario structure and branch coverage.
- `node --check` for JavaScript sources — catches syntax errors.
- `node tests/test_guided_engine.mjs` — offline DOM-harness tests branch selection, back navigation, case switch, typed notes and exported Markdown content.
- `python scripts/check_repo_safety.py` — catches a small set of obvious secret patterns; **not comprehensive secret scanning**.

## Manual browser QA required before public launch
- Desktop: Chrome/Edge/Firefox, 1280px wide: navigate main academy and guided console, switch cases, follow every option path, restart and back.
- Mobile: Chrome and Safari 390px wide: keyboard accessibility, touch targets, sticky navigation and no horizontal overflow.
- Screen-reader labels: keyboard navigation (Tab/Enter), focus indicators, grouped answers, announcements for step changes and incident outcomes.
- Export: enter **fictional** notes, export `.md`, review document headings/links and confirm the output contains no real data.
- Security: inspect Network tab while using static site. It should not POST notes or request authentication; external Microsoft Learn links only load if selected.
- Privacy: confirm browser `localStorage` is only used by the legacy academy's progress and not uploaded to any service.
- Content: reviewers verify every cited Microsoft Learn URL and product-specific command; avoid interpreting scenario outcomes as real diagnoses.

**Caution:** The initial package's automated smoke test is a DOM-harness test, *not* a full live-browser visual/accessibility test. Do not publish production-readiness or claim that all browser combinations have been tested on this basis.

# Scenario authoring standard

A useful incident is not a long answer. It is a **reproducible decision tree** with observable facts and safe next steps.

## Required quality bar
1. State tenant topology, scope, reproducible symptoms and preconditions. Use synthetic data.
2. Ask for evidence before naming a root cause; distinguish hypotheses from confirmed findings.
3. Each branch must change the investigation and explain why. Terminal outcomes must not assert a diagnosis that was not observed.
4. Safe commands must be read-only, with context and prerequisites. No copy-and-execute remediation commands in simulations.
5. Separate immediate containment, potential change-controlled remediation, validation, rollback and escalation.
6. Link to authoritative Microsoft Learn/PowerShell docs rather than copying large sections. Refresh claims when services change.
7. Include `reviewedOn` date; mark potentially outdated articles for re-review before public promotion.
8. Cover user privacy, accessibility, keyboard access and a plain-language explanation of technical results.

## Content review checklist
- Correct Exchange Online versus on-premises tooling?
- Differentiate Microsoft-native cross-tenant OneDrive **move** from third-party **copy/sync** tools?
- Confirm error codes and licensing are not overgeneralized?
- Does each choice reach a meaningful conclusion and a reusable incident summary?
- Does the lab teach technical judgment rather than memorizing a command?

Official references are evidence, not a substitute for careful support engineering. This project does not reproduce proprietary Microsoft content.

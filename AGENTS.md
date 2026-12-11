# AGENTS.md

## Boundaries

- This repository contains public transport data and documentation only.
- Treat protected application and legacy data directories outside this folder as read-only.
- Correct erroneous output directly. Do not retain an obsolete or incorrect parallel dataset.
- Keep one LRT timetable JSON per station.

## Documentation

- Every data, configuration, verification, or asset file must have a companion `.README.md`.
- Every directory must have its own `README.md`.
- The main README follows the public OneDirect Open Source structure: status, TOC, usage, relationships, correction log, security, verification, structure, and license.
- Update the manifest, companion documentation, and changelog when data changes.

## Security

- Public routes, public stops, public coordinates, service periods, and published LRT departures only.
- Never add accounts, personal data, contact details, credentials, internal endpoints, cookies, private headers, server variables, capture metadata, or live vehicle positions.
- Do not copy private repository history into this public data repository.

## Verification

Before finishing:

```bash
node verify.mjs
```

The release is complete only when `verification.json` reports `passed`, has no errors, and records zero sensitive-data matches.

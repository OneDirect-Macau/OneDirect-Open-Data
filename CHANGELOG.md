# Changelog

## 2026-12-11 public release

### Corrected or overwritten

- Bus `6A`: replaced the outdated stop pair involving `M150` and `M145/2` with `M147` at the hospital turn, producing the corrected 41-stop direction.
- Bus `6B`: corrected the route description from `媽閣 - 山頂醫院` to `凱泉灣 - 山頂醫院` and replaced the stale hospital stop sequence with `M150` and `M145/1`, producing the corrected 24-stop direction.
- Bus `MT2`: corrected the destination from `氹仔中央公園` to `澳門機場` and replaced the outdated schedule with the corrected `06:50–23:40` service pattern.
- Bus `25AX`: corrected the route type from a two-way route to a circular route and removed the stale reverse geometry.
- Bus platform assignments: resolved shared parent stop IDs to the exact platform or berth ID used by each corrected route direction.
- Bus `36`: excluded because it is absent from the corrected current route catalog; the same correction distinguishes updated `MT2` as the `城市日前地–澳門機場` route.
- Bus geometry: retained only pairs that exist in the corrected current route-direction catalog.

### Sanitized or excluded

- Removed LRT timetable `sourceImage` capture metadata.
- Excluded LRT timetable page and generation metadata.
- Excluded fictional example routes, stops, fares, and ETA records.
- Excluded live vehicle data and estimated arrival output.
- Excluded account, authentication, email, contact, environment, server, and internal configuration content.

### Added

- Stable platform-level stop relationships through `parentStopId`.
- Extended-clock fields for LRT departures after midnight.
- Split all 14,220 LRT timetable rows into 15 station files and removed the monolithic timetable JSON.
- Reworked the main README to follow the OneDirect Open Source status, navigation, usage, security, verification, and license structure.
- Added directory documentation plus a companion README for every data, configuration, verification, and banner file, including all 15 station timetables.
- Added offline SVG documentation banners.
- Source fingerprints and output checksums in `manifest.json`.
- Automated structural and sensitive-data verification in `verify.mjs`.

<p align="right"><a href="./README.md">繁體中文</a> · <a href="./README.en.md"><strong>English (UK)</strong></a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/onedirect-logo-dark.png" />
    <img src="./assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

<p align="center">
  <img src="./assets/readme/open-data-banner.svg" alt="OneDirect Open Data bus and LRT data banner" width="100%" />
</p>

# 🚍 OneDirect Open Data

> **English (UK) is the authoritative version.** The Traditional Chinese translation is maintained with the same scope, figures, corrections, and safety rules.

<p><kbd>91 Bus Routes</kbd> <kbd>597 Bus Stops</kbd> <kbd>3 LRT Lines</kbd> <kbd>14220 Departures</kbd> <kbd>UTF-8 JSON</kbd> <kbd>Apache-2.0</kbd></p>

> Reusable public reference data for Macau buses and light rail. Every dataset has its own README. Incorrect records are overwritten with corrected values; obsolete records are not retained in parallel.

## 📊 Dataset status

| Item | Status |
| --- | --- |
| Version | `2026.12.11` |
| Last updated | 2026-12-11 |
| Format | UTF-8 JSON |
| Licence | Apache License 2.0 |
| Coordinate reference system | WGS 84 |
| Bus routes | 91 |
| Bus directions | 112 |
| Bus platform stops | 597 |
| Bus route-stop rows | 2840 |
| Bus schedule rows | 563 |
| Bus geometries | 112 |
| LRT lines | 3 |
| LRT stations | 15 |
| LRT timetable files | 15 |
| LRT timetable rows | 14220 |
| Verification | Passed |
| Sensitive-data matches | 0 |

## 🧭 Contents

- [Purpose](#purpose)
- [Coverage](#coverage)
- [Quick start](#quick-start)
- [Relationships](#relationships)
- [Corrections](#corrections)
- [Public-data filtering](#security)
- [Verification](#verification)
- [Structure](#structure)
- [Documentation](#documentation)
- [Maintenance](#maintenance)
- [Licence](#license)

<a id="purpose"></a>

## 🌐 Purpose

This repository provides public transport reference data for apps, maps, route search, route detail, and timetable lookup. It excludes fictional mock routes, mock ETA records, live vehicle positions, account data, and internal service configuration.

| Use case | Dataset |
| --- | --- |
| Route search and detail | `bus/routes.json`, `lrt/lines.json` |
| Stops and map display | `bus/stops.json`, `lrt/stations.json` |
| Route sequences | `bus/route-stops.json`, `lrt/line-stops.json` |
| Service periods and headways | `bus/schedules.json` |
| Map geometry | `bus/route-geometries.json`, `lrt/line-geometries.json` |
| Single-station departure lookup | `lrt/timetables/by-station/` |

<a id="coverage"></a>

## 📦 Coverage

| Module | Content | Documentation |
| --- | --- | --- |
| Bus | 91 routes, 112 directions, 597 platform stops | [Bus README](./bus/README.en.md) |
| LRT | 3 lines, 15 stations, 14220 departures | [LRT README](./lrt/README.en.md) |
| Manifest | Counts, source fingerprints, and output checksums | [Manifest README](./manifest.README.md) |
| Verification | Structural, relational, and sensitive-data checks | [Verification README](./verification.README.md) |

<a id="quick-start"></a>

## 🚀 Quick start

```js
import routes from "./bus/routes.json" with { type: "json" };
import routeStops from "./bus/route-stops.json" with { type: "json" };
import stops from "./bus/stops.json" with { type: "json" };

const stopsById = new Map(stops.map((stop) => [stop.stopId, stop]));
const orderedStops = routeStops
  .filter((row) => row.routeId === "1" && row.directionIndex === 0)
  .sort((left, right) => left.sequence - right.sequence)
  .map((row) => stopsById.get(row.stopId));
```

Each LRT station has its own timetable file:

```js
import timetableIndex from "./lrt/timetables/index.json" with { type: "json" };

const station = timetableIndex.stations.find(
  (item) => item.stationId === "Airport",
);
const timetable = await import(
  `./lrt/timetables/${station.file}`,
  { with: { type: "json" } }
);
```

<a id="relationships"></a>

## 🔗 Relationships

| Relationship | Key |
| --- | --- |
| Bus route → stop sequence | `routeId + directionIndex` |
| Bus route-stop → stop | `stopId` |
| Bus route → schedule | `routeId` |
| Bus route → geometry | `routeId + directionIndex` |
| LRT line → line-stop | `lineId` |
| LRT line-stop → station | `stopId` |
| LRT station → timetable | `stationId` |

<a id="corrections"></a>

## ✅ Corrections and overrides

| Dataset | Treatment |
| --- | --- |
| Bus 6A | Replaced the incorrect M150/M145/2 hospital sequence with M147, producing a 41-stop direction. |
| Bus 6B | Corrected the name to 凱泉灣–山頂醫院 and replaced the hospital stops with M150 and M145/1, producing 24 stops. |
| Bus MT2 | Corrected the destination to Macau Airport and updated the service pattern to 06:50–23:40. |
| Bus 25AX | Corrected the route type to circular and removed stale reverse geometry. |
| Bus 36 | Removed because it is absent from the corrected current catalogue. |
| Platform IDs | Resolved shared parent IDs to the exact platform or berth IDs used by each route direction. |
| LRT timetable | Removed source image and capture metadata while preserving all 14,220 public departures. |

The full audit trail is in [CHANGELOG.md](./CHANGELOG.md).

<a id="security"></a>

## 🔒 Public-data filtering rules

| Category | Rule |
| --- | --- |
| Personal data | No accounts, contact details, or internal personnel data. |
| Credentials | No API keys, tokens, cookies, passwords, or signing secrets. |
| Infrastructure | No internal URLs, server settings, endpoints, headers, or environment variables. |
| Capture metadata | No source-image paths, capture pages, or internal processing metadata. |
| Non-public transit data | No live vehicle positions, private ETA records, or unauthorised data. |
| Error retention | Incorrect values are corrected directly and are not retained in the release. |

<a id="verification"></a>

## 🧪 Verification

| Check | Result |
| --- | ---: |
| JSON parse | Passed |
| Bus route-stop references | 2840 |
| Bus route-direction coverage | 112 |
| Bus geometry pairs | 112 |
| LRT station files | 15 |
| LRT timetable rows | 14220 |
| Missing or duplicate timetable rows | 0 |
| Companion README files | 35 |
| Local documentation links | 319 |
| Sensitive-data matches | 0 |

<a id="structure"></a>

## 🏗️ Structure

```text
open-data/
├── bus/
├── lrt/
│   └── timetables/
│       └── by-station/
├── assets/readme/
├── AGENTS.md
├── README.md
├── README.en.md
├── CHANGELOG.md
├── manifest.json
├── verification.json
├── verify.mjs
└── LICENSE
```

<a id="documentation"></a>

## 📚 Documentation

| Area | English (UK) |
| --- | --- |
| Bus data | [bus/README.en.md](./bus/README.en.md) |
| LRT data | [lrt/README.en.md](./lrt/README.en.md) |
| LRT timetables | [lrt/timetables/README.en.md](./lrt/timetables/README.en.md) |
| Station timetable index | [by-station/README.en.md](./lrt/timetables/by-station/README.en.md) |

Every data, configuration, verification, and image asset has a bilingual companion README under its own directory.

<a id="maintenance"></a>

## 🤝 Maintenance

1. Use only data confirmed to be public and reusable.
2. Overwrite incorrect output directly.
3. Update the manifest checksums, bilingual documentation, and changelog together.
4. Keep one LRT timetable JSON per station.
5. Run `node verify.mjs`.
6. Confirm protected source directories remain unchanged.

<a id="license"></a>

## 📄 Licence

Apache License 2.0. See [LICENSE](./LICENSE).

Copyright 2026 OneDirect contributors.

---

<p align="center"><a href="#">Back to top</a></p>

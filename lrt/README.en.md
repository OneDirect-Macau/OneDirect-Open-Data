<p align="right"><a href="./README.md">繁體中文</a> · <a href="./README.en.md"><strong>English (UK)</strong></a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/onedirect-logo-dark.png" />
    <img src="../assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

<p align="center">
  <img src="../assets/readme/lrt-data-banner.svg" alt="OneDirect LRT data banner" width="100%" />
</p>

# 🚈 LRT Data

> **English (UK) is the authoritative version.**

## 🧭 Contents

- [Coverage](#coverage)
- [Files](#files)
- [Time conventions](#time)
- [Documentation](#docs)
- [Security](#security)
- [Licence](#license)

<a id="coverage"></a>

## 📊 Coverage

| Dataset | Rows | Documentation |
| --- | ---: | --- |
| Lines | 3 | [lines.README.md](./lines.README.md) |
| Stations | 15 | [stations.README.md](./stations.README.md) |
| Line-stop rows | 17 | [line-stops.README.md](./line-stops.README.md) |
| Line geometries | 3 | [line-geometries.README.md](./line-geometries.README.md) |
| Station timetable files | 15 | [timetables/README.en.md](./timetables/README.en.md) |
| Timetable departures | 14220 | [Station index](./timetables/by-station/README.en.md) |

<a id="files"></a>

## 📦 Files

| JSON | Purpose |
| --- | --- |
| [lines.json](./lines.json) | Line IDs, names, colour, and station counts |
| [stations.json](./stations.json) | Station names, coordinates, and line membership |
| [line-stops.json](./line-stops.json) | Source station sequence |
| [line-geometries.json](./line-geometries.json) | LRT GeoJSON LineString |
| [timetables/index.json](./timetables/index.json) | Index of all station timetable files |
| [timetables/by-station/](./timetables/by-station/) | One timetable JSON per station |

<a id="time"></a>

## ⏱️ Timetable conventions

- Service types are `mon_thu`, `friday`, and `sat_sun`.
- `departureSeconds` is measured from the start of the service day.
- Extended times such as `24:15` are preserved.
- `serviceDayOffset` and `secondsAfterMidnight` provide machine-readable time values.

<a id="docs"></a>

## 📚 Documentation

- [Timetable overview](./timetables/README.en.md)
- [Timetable index](./timetables/index.README.md)
- [Station timetable index](./timetables/by-station/README.en.md)

<a id="security"></a>

## 🔒 Security boundary

No source-image paths, capture pages, live positions, accounts, or credentials are retained.

<a id="license"></a>

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

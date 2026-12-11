<p align="right"><a href="./README.md">繁體中文</a> · <a href="./README.en.md"><strong>English (UK)</strong></a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/onedirect-logo-dark.png" />
    <img src="../../assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

# 🗓️ LRT Timetables

> **English (UK) is the authoritative version.** Read the index first and load only the required station timetable.

## 🧭 Contents

- [Layout](#layout)
- [Service types](#services)
- [Time conventions](#time)
- [Usage](#usage)
- [Verification](#verification)
- [Licence](#license)

<a id="layout"></a>

## 📁 Layout

| File | Purpose | Documentation |
| --- | --- | --- |
| [index.json](./index.json) | Station metadata, row counts, and relative file paths | [index.README.md](./index.README.md) |
| [by-station/](./by-station/) | One timetable JSON per station | [by-station/README.en.md](./by-station/README.en.md) |

The former single 14,220-row file has been removed so that a client does not need to download every departure to display one station.

<a id="services"></a>

## 🚦 Service types

| Value | Meaning |
| --- | --- |
| `mon_thu` | Monday–Thursday timetable |
| `friday` | Friday timetable |
| `sat_sun` | Saturday, Sunday, and public-holiday timetable |

<a id="time"></a>

## ⏱️ Time conventions

- `departureSeconds` starts from the beginning of the service day.
- `departureTime` retains extended times such as `24:15`.
- `serviceDayOffset` indicates a following service-day offset.
- `secondsAfterMidnight` supports conventional clock arithmetic.

<a id="usage"></a>

## 🚀 Usage

```js
import index from "./index.json" with { type: "json" };

const station = index.stations.find((item) => item.stationId === "Union_Hospital");
const timetable = await import(
  `./${station.file}`,
  { with: { type: "json" } }
);
```

<a id="verification"></a>

## ✅ Verification

- Station files: 15
- Departures: 14220
- Missing rows: 0
- Duplicate rows: 0
- Sensitive-data matches: 0

<a id="license"></a>

## 📄 Licence

Apache-2.0. See [LICENSE](../../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

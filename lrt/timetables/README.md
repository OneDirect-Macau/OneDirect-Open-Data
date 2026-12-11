<p align="right"><a href="./README.md"><strong>繁體中文</strong></a> · <a href="./README.en.md">English (UK)</a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/onedirect-logo-dark.png" />
    <img src="../../assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

> **語言原則：** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules.

# 🗓️ LRT Timetables

<p align="right"><strong>繁體中文</strong> · <a href="../../README.md">專案首頁</a> · <a href="../README.md">LRT Data</a></p>

<p><kbd>Edition 2026-09</kbd>
<kbd>15 Station Files</kbd>
<kbd>14220 Departures</kbd>
<kbd>Apache-2.0</kbd></p>

> **每一站使用獨立 JSON。先查索引，再只載入需要的 station timetable。**

## 🧭 目錄

- [檔案布局](#layout)
- [Service Types](#services)
- [時間規則](#time)
- [使用方式](#usage)
- [驗證](#verification)
- [License](#license)

<a id="layout"></a>

## 📁 檔案布局

| File | Purpose | README |
| --- | --- | --- |
| [index.json](./index.json) | Station file index、筆數及 line membership | [index.README.md](./index.README.md) |
| [by-station/](./by-station/) | 15 個一站一 JSON 檔 | [by-station/README.md](./by-station/README.md) |

原單一 14,220-row JSON 已移除，避免查詢單站時下載全部班次。

<a id="services"></a>

## 🚦 Service Types

| Value | Description |
| --- | --- |
| `mon_thu` | Monday to Thursday timetable |
| `friday` | Friday timetable |
| `sat_sun` | Saturday, Sunday, and holiday timetable |

<a id="time"></a>

## ⏱️ 時間規則

- `departureSeconds` 由 service-day start 計算。
- `departureTime` 保留 `24:xx` 等 extended clock。
- `serviceDayOffset` 及 `secondsAfterMidnight` 方便 machine processing。

<a id="usage"></a>

## 🚀 使用方式

```js
import index from "./index.json" with { type: "json" };

const station = index.stations.find((item) => item.stationId === "Union_Hospital");
const timetable = await import(
  `./${station.file}`,
  { with: { type: "json" } }
);
```

<a id="verification"></a>

## ✅ 驗證

- Station files：15
- Departures：14220
- Missing rows：0
- Duplicate rows：0
- Sensitive-data matches：0

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../../LICENSE)。

---

<p align="center"><a href="#">Back to top</a></p>

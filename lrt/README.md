<p align="right"><a href="./README.md"><strong>繁體中文</strong></a> · <a href="./README.en.md">English (UK)</a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/onedirect-logo-dark.png" />
    <img src="../assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

> **語言原則：** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules.

# 🚈 LRT Data

<p align="center">
  <img src="../assets/readme/lrt-data-banner.svg" alt="OneDirect LRT data banner" width="100%" />
</p>

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a></p>

<p><kbd>3 Lines</kbd>
<kbd>15 Stations</kbd>
<kbd>14220 Departures</kbd>
<kbd>One File Per Station</kbd>
<kbd>Apache-2.0</kbd></p>

> **LRT line、station、站序、geometry 及逐站班次資料。**

## 🧭 目錄

- [資料範圍](#coverage)
- [檔案清單](#files)
- [時間規則](#time)
- [Banner 與文件](#docs)
- [安全邊界](#security)
- [License](#license)

<a id="coverage"></a>

## 📊 資料範圍

| Dataset | Rows | README |
| --- | ---: | --- |
| Lines | 3 | [lines.README.md](./lines.README.md) |
| Stations | 15 | [stations.README.md](./stations.README.md) |
| Line-stop rows | 17 | [line-stops.README.md](./line-stops.README.md) |
| Line geometries | 3 | [line-geometries.README.md](./line-geometries.README.md) |
| Timetable station files | 15 | [timetables/README.md](./timetables/README.md) |
| Timetable departures | 14220 | [Station index](./timetables/by-station/README.md) |

<a id="files"></a>

## 📦 檔案清單

| JSON | 用途 |
| --- | --- |
| [lines.json](./lines.json) | Line ID、中英文名稱、顏色及站數 |
| [stations.json](./stations.json) | Station ID、名稱、座標及 line membership |
| [line-stops.json](./line-stops.json) | Source station order |
| [line-geometries.json](./line-geometries.json) | LRT GeoJSON LineString |
| [timetables/index.json](./timetables/index.json) | 15 個 station timetable 的索引、筆數及 line |
| [timetables/by-station/](./timetables/by-station/) | 一站一 JSON 的班次資料 |

<a id="time"></a>

## ⏱️ 時間規則

- `serviceType`：`mon_thu`、`friday`、`sat_sun`。
- `departureSeconds` 由 service day 開始計算。
- 午夜後班次可使用 `24:15` 等 extended clock。
- `serviceDayOffset` 及 `secondsAfterMidnight` 保留 machine-readable 時間。

<a id="docs"></a>

## 📚 Banner 與文件

- [LRT banner documentation](./../assets/readme/lrt-data-banner.README.md)
- [Timetable index README](./timetables/index.README.md)
- [Station timetable index](./timetables/by-station/README.md)

<a id="security"></a>

## 🔒 安全邊界

未保留 `sourceImage`、抓取頁面、實時位置、帳戶或 credential 資料。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE)。

---

<p align="center"><a href="#">Back to top</a></p>

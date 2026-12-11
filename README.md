<p align="right"><a href="./README.md"><strong>繁體中文</strong></a> · <a href="./README.en.md">English (UK)</a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/onedirect-logo-dark.png" />
    <img src="./assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

> **語言原則：** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules.

# 🚍 OneDirect Open Data

<p align="center">
  <img src="./assets/readme/open-data-banner.svg" alt="OneDirect Open Data bus and LRT data banner" width="100%" />
</p>

<p align="right">
  <strong>繁體中文</strong>
</p>

<p><kbd>91 Bus Routes</kbd>
<kbd>597 Bus Stops</kbd>
<kbd>3 LRT Lines</kbd>
<kbd>14220 Departures</kbd>
<kbd>UTF-8 JSON</kbd>
<kbd>Apache-2.0</kbd></p>

> **可直接重用的澳門巴士及輕軌公開資料。**
>
> 本資料集只收錄適合公開分享的路線、站點、站序、班距、線形及班次資料。所有檔案均有獨立說明，修正資料會直接覆蓋錯誤內容，不會同時保留舊錯誤版本。

## 📊 資料集狀態

| 項目 | 狀態 |
| --- | --- |
| Version | `2026.12.11` |
| Last updated | 2026-12-11 |
| Format | UTF-8 JSON |
| License | Apache License 2.0 |
| Coordinate system | WGS 84 |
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
| Latest verification | Passed |
| Sensitive-data matches | 0 |

## 🧭 目錄

- [資料用途](#purpose)
- [資料範圍](#coverage)
- [快速開始](#quick-start)
- [資料關聯](#relationships)
- [修正與覆蓋](#corrections)
- [公開資料過濾規則](#security)
- [驗證](#verification)
- [目錄結構](#structure)
- [檔案文件索引](#documentation)
- [維護流程](#maintenance)
- [License](#license)

<a id="purpose"></a>

## 🌐 資料用途

此 repository 提供應用程式、地圖、搜尋、路線詳情及班次查詢所需的公開交通資料。資料不使用虛構 Mock route、Mock ETA、實時車輛位置、帳戶資料或內部服務設定。

| 使用場景 | 對應資料 |
| --- | --- |
| 路線搜尋與詳情 | `bus/routes.json`、`lrt/lines.json` |
| 站點及地圖顯示 | `bus/stops.json`、`lrt/stations.json` |
| 路線站序 | `bus/route-stops.json`、`lrt/line-stops.json` |
| 班距及服務時段 | `bus/schedules.json` |
| 路線繪製 | `bus/route-geometries.json`、`lrt/line-geometries.json` |
| 單站班次查詢 | `lrt/timetables/by-station/` |

<a id="coverage"></a>

## 📦 資料範圍

| 模組 | 內容 | 文件 |
| --- | --- | --- |
| Bus | 91 routes、112 directions、597 platform stops | [Bus README](./bus/README.md) |
| LRT | 3 lines、15 stations、14220 departures | [LRT README](./lrt/README.md) |
| Manifest | 筆數、來源 fingerprint、輸出 checksum | [Manifest README](./manifest.README.md) |
| Verification | 結構、關聯及敏感資料掃描結果 | [Verification README](./verification.README.md) |

<a id="quick-start"></a>

## 🚀 Quick Start

### 查詢一條巴士路線

```js
import routes from "./bus/routes.json" with { type: "json" };
import routeStops from "./bus/route-stops.json" with { type: "json" };
import stops from "./bus/stops.json" with { type: "json" };

const routeId = "1";
const directionIndex = 0;
const route = routes.find((item) => item.routeId === routeId);
const stopsById = new Map(stops.map((stop) => [stop.stopId, stop]));

const orderedStops = routeStops
  .filter((row) => row.routeId === routeId && row.directionIndex === directionIndex)
  .sort((left, right) => left.sequence - right.sequence)
  .map((row) => stopsById.get(row.stopId));
```

### 查詢一個 LRT 站的班次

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

每個 station 使用自己的 JSON，不需要一次載入全部 14220 筆班次。

<a id="relationships"></a>

## 🔗 資料關聯

```mermaid
erDiagram
    BUS_ROUTE ||--o{ BUS_ROUTE_STOP : contains
    BUS_STOP ||--o{ BUS_ROUTE_STOP : appears_in
    BUS_ROUTE ||--o{ BUS_SCHEDULE : operates
    BUS_ROUTE ||--o{ BUS_GEOMETRY : maps
    LRT_LINE ||--o{ LRT_LINE_STOP : contains
    LRT_STATION ||--o{ LRT_LINE_STOP : appears_in
    LRT_STATION ||--o{ LRT_TIMETABLE : owns
    LRT_LINE ||--o{ LRT_GEOMETRY : maps
```

| 關聯 | 鍵值 |
| --- | --- |
| Bus route → stop sequence | `routeId + directionIndex` |
| Bus route-stop → stop | `stopId` |
| Bus route → schedule | `routeId` |
| Bus route → geometry | `routeId + directionIndex` |
| LRT line → line-stop | `lineId` |
| LRT line-stop → station | `stopId` |
| LRT station → timetable | `stationId` |

<a id="corrections"></a>

## ✅ 修正與覆蓋

錯誤資料已在輸出檔直接覆蓋，不會保留在新資料集中。

| 資料 | 處理 |
| --- | --- |
| Bus 6A | 以 M147 山頂醫院總站取代表現錯誤的 M150／M145/2 組合，輸出 41 站方向。 |
| Bus 6B | 路線名改為「凱泉灣 - 山頂醫院」，醫院段改用 M150 及 M145/1，輸出 24 站方向。 |
| Bus MT2 | 目的地改為澳門機場，服務時段更新為 06:50–23:40。 |
| Bus 25AX | 由雙向路線修正為循環線，並移除失效反向 geometry。 |
| Bus 36 | 從現行修正 catalog 移除，不保留錯誤或過時路線。 |
| Platform IDs | 共用 parent stop ID 解析為實際 platform／berth ID。 |
| LRT timetable | 移除 sourceImage 及抓取流程欄位，保留 14,220 筆公開班次。 |

完整記錄見 [CHANGELOG.md](./CHANGELOG.md) 及其 [檔案 README](./CHANGELOG.README.md)。

<a id="security"></a>

## 🔒 公開資料過濾規則

| 類別 | 規則 |
| --- | --- |
| Personal data | 不收錄帳戶、聯絡資料或內部人員資料。 |
| Credentials | 不收錄 API key、token、cookie、password 或簽名資料。 |
| Infrastructure | 不收錄內部 URL、server 設定、endpoint、header 或環境變數。 |
| Capture metadata | 不收錄圖片來源、抓取頁面或內部處理流程。 |
| Non-public transit data | 不收錄實時車輛位置、私人 ETA 或未授權資料。 |
| Error retention | 錯誤欄位直接修正，不把原錯誤資料另存於 release。 |

執行：

```bash
node verify.mjs
```

驗證結果會寫入 `verification.json`。

<a id="verification"></a>

## 🧪 驗證

| 檢查 | 結果 |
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

## 🏗️ 目錄結構

```text
open-data/
├── bus/
│   ├── README.md
│   ├── routes.json
│   ├── routes.README.md
│   ├── stops.json
│   ├── stops.README.md
│   ├── route-stops.json
│   ├── route-stops.README.md
│   ├── schedules.json
│   ├── schedules.README.md
│   ├── route-geometries.json
│   └── route-geometries.README.md
├── lrt/
│   ├── README.md
│   ├── lines.json
│   ├── stations.json
│   ├── line-stops.json
│   ├── line-geometries.json
│   └── timetables/
│       ├── README.md
│       ├── index.json
│       ├── index.README.md
│       └── by-station/
│           ├── README.md
│           ├── Airport.json
│           ├── Airport.README.md
│           └── ...
├── assets/readme/
├── AGENTS.md
├── CHANGELOG.md
├── manifest.json
├── verification.json
├── verify.mjs
├── README.md
└── LICENSE
```

<a id="documentation"></a>

## 📚 文件索引

### 目錄文件

| 文件 | 用途 |
| --- | --- |
| [Bus](./bus/README.md) | 巴士 routes、stops、站序、班距及 geometry |
| [LRT](./lrt/README.md) | LRT lines、stations、站序及 geometry |
| [LRT timetables](./lrt/timetables/README.md) | 班次索引、service types 及時間規則 |
| [Station timetable files](./lrt/timetables/by-station/README.md) | 15 個 station JSON 的完整索引 |
| [README assets](./assets/readme/README.md) | 本地 SVG banner 及檔案說明 |

### Repository 文件

| 文件 | 說明文件 |
| --- | --- |
| [CHANGELOG.md](./CHANGELOG.md) | [CHANGELOG.README.md](./CHANGELOG.README.md) |
| [manifest.json](./manifest.json) | [manifest.README.md](./manifest.README.md) |
| [verification.json](./verification.json) | [verification.README.md](./verification.README.md) |
| [verify.mjs](./verify.mjs) | [verify.README.md](./verify.README.md) |
| [LICENSE](./LICENSE) | [LICENSE.README.md](./LICENSE.README.md) |
| [AGENTS.md](./AGENTS.md) | 自包含的開發與安全規則 |

所有 data／config／verification 檔案均有同名 `.README.md` 文件。每個 station JSON 亦有自己的 README。

<a id="maintenance"></a>

## 🤝 維護流程

1. 只從已確認可公開的來源讀取資料。
2. 修正錯誤後直接覆蓋輸出，不建立第二份錯誤資料。
3. 同步更新 JSON、manifest checksums、相關 README 及 CHANGELOG。
4. LRT timetable 保持一站一檔，不重新合併為單一大檔。
5. 執行 `node verify.mjs`。
6. 確認受保護來源目錄沒有修改。
7. 提交前檢查所有 README 連結。

<a id="license"></a>

## 📄 License

Apache License 2.0，詳見 [LICENSE](./LICENSE)。

Copyright 2026 OneDirect contributors.

---

<p align="center"><a href="#">Back to top</a></p>

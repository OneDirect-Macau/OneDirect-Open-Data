<p align="right"><a href="./README.md"><strong>繁體中文</strong></a> · <a href="./README.en.md">English (UK)</a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/onedirect-logo-dark.png" />
    <img src="../assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

> **語言原則：** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules.

# 🚌 Bus Data

<p align="center">
  <img src="../assets/readme/bus-data-banner.svg" alt="OneDirect bus data banner" width="100%" />
</p>

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a></p>

<p><kbd>JSON</kbd>
<kbd>91 Routes</kbd>
<kbd>597 Stops</kbd>
<kbd>GeoJSON</kbd>
<kbd>Apache-2.0</kbd></p>

> **提供澳門巴士 routes、platform stops、方向站序、服務班距及道路 geometry。**

## 🧭 目錄

- [資料範圍](#coverage)
- [檔案清單](#files)
- [資料流程](#flow)
- [修正資料](#corrections)
- [驗證](#verification)
- [安全邊界](#security)
- [License](#license)

<a id="coverage"></a>

## 📊 資料範圍

| Dataset | Rows | Key | README |
| --- | ---: | --- | --- |
| Routes | 91 | `routeId` | [routes.README.md](./routes.README.md) |
| Platform stops | 597 | `stopId` | [stops.README.md](./stops.README.md) |
| Route-stop rows | 2840 | `routeId + directionIndex + sequence` | [route-stops.README.md](./route-stops.README.md) |
| Schedules | 563 | `scheduleId` | [schedules.README.md](./schedules.README.md) |
| Geometries | 112 | `routeId + directionIndex` | [route-geometries.README.md](./route-geometries.README.md) |

<a id="files"></a>

## 📦 檔案清單

| JSON | 說明 |
| --- | --- |
| [routes.json](./routes.json) | 路線名稱、循環／雙向類型及方向摘要 |
| [stops.json](./stops.json) | Platform-level bus stops、parent IDs、名稱、座標及 route membership |
| [route-stops.json](./route-stops.json) | 每個方向的一站一列有序站序 |
| [schedules.json](./schedules.json) | Route-level 服務日、時段及班距 |
| [route-geometries.json](./route-geometries.json) | 每個有效 route-direction 的 GeoJSON LineString |

<a id="flow"></a>

## 🔄 資料流程

```mermaid
flowchart LR
    A["routes.json"] --> B["route-stops.json"]
    C["stops.json"] --> B
    A --> D["schedules.json"]
    A --> E["route-geometries.json"]
```

站點座標使用 named latitude／longitude；geometry 使用 GeoJSON `[longitude, latitude]`。

<a id="corrections"></a>

## ✅ 修正資料

- 6A、6B 醫院段站序已覆蓋為修正值。
- MT2 目的地及服務時段已更新。
- 25AX 已修正為循環線。
- Obsolete route 36 已移除。
- Platform suffix 已按實際 berth 使用，不把 parent station 當成 platform。

<a id="verification"></a>

## 🧪 驗證

- 2840 個 route-stop references 全部有效。
- 112 個 route directions 全部有 geometry。
- Coordinate、sequence、route membership 及 geometry pair 均通過。

<a id="security"></a>

## 🔒 安全邊界

不包含 account、contact、credential、internal endpoint、live vehicle 或未授權 payload。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE)。

---

<p align="center"><a href="#">Back to top</a></p>

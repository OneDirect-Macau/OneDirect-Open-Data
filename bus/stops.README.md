# 📍 Bus Stops

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a> · <a href="README.md">Bus Data</a></p>

<p><kbd>JSON</kbd>
<kbd>597 Stops</kbd>
<kbd>WGS 84</kbd></p>

> **平台／月台級巴士站、parent station、座標及 route membership。**

## 🧭 目錄

- [用途](#purpose)
- [資料一覽](#glance)
- [檔案結構](#structure)
- [來源與修正](#source)
- [使用方式](#usage)
- [驗證與安全](#verification)
- [License](#license)

<a id="purpose"></a>

## 🌐 用途

站點搜尋、地圖 marker、附近站點及 parent／platform 關聯。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Rows | 597 |
| Coordinate system | WGS 84 |
| Key | `stopId` |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [stops.json](stops.json) |
| Root type | Array of stop objects |
| Primary key | `stopId` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| stopId | string | Platform or berth ID |
| parentStopId | string | Shared station ID |
| nameZh | string | Chinese stop name |
| mode | string | Fixed value bus |
| coordinates | object | latitude and longitude |
| routeIds | string[] | Serving route IDs |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| stopId | route-stops |
| parentStopId | Groups platforms |


<a id="source"></a>

## 🗂️ 來源與修正

由修正後 platform-level bus stop catalog 產生。

共用 parent IDs 已解析到實際 platform／berth；route membership 已對齊現行 route list。

<a id="usage"></a>

## 🚀 使用方式

```js
import stops from "./stops.json" with { type: "json" };
const stopsById = new Map(stops.map((stop) => [stop.stopId, stop]));
```

<a id="verification"></a>

## ✅ 驗證與安全

驗證 597 個 unique stop IDs、parent relationship、WGS 84 range 及 route references。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

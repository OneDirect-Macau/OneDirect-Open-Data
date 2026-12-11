# 🧭 Bus Routes

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a> · <a href="README.md">Bus Data</a></p>

<p><kbd>JSON</kbd>
<kbd>91 Routes</kbd>
<kbd>Public IDs</kbd></p>

> **巴士路線名稱、循環／雙向類型及方向摘要。**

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

搜尋路線及取得 route direction summary。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Rows | 91 |
| Directions | 112 |
| Mode | bus |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [routes.json](routes.json) |
| Root type | Array of route objects |
| Primary key | `routeId` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| routeId | string | Public route number |
| nameZh | string | Chinese route name and endpoints |
| mode | string | Fixed value bus |
| routeType | string | 2-way or circular |
| directionCount | integer | Number of directions |
| directions | array | Direction index, name, origin, destination, stop count |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| routeId | route-stops, schedules, geometries |


<a id="source"></a>

## 🗂️ 來源與修正

由修正後 OneDirect transit catalog 產生，snapshot 日期為 2026-11-29。

已覆蓋 6A、6B、MT2、25AX 的錯誤 route metadata，並移除 obsolete route 36。

<a id="usage"></a>

## 🚀 使用方式

```js
import routes from "./routes.json" with { type: "json" };
const route = routes.find((item) => item.routeId === "MT2");
```

<a id="verification"></a>

## ✅ 驗證與安全

驗證 91 個 unique route IDs，direction count 與 direction array 一致。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

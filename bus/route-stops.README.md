# 🛣️ Bus Route Stops

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a> · <a href="README.md">Bus Data</a></p>

<p><kbd>JSON</kbd>
<kbd>2840 Rows</kbd>
<kbd>Ordered</kbd></p>

> **每個巴士方向的一站一列有序站序。**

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

建立 route detail、方向站序、ETA target ordering 及 geometry waypoints。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Rows | 2840 |
| Directions | 112 |
| Sequence | 1-based |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [route-stops.json](route-stops.json) |
| Root type | Array of route-stop rows |
| Primary key | `routeId + directionIndex + sequence` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| routeId | string | Route ID |
| directionIndex | integer | Direction index |
| directionName | string | Forward or Backward |
| sequence | integer | One-based station order |
| stopId | string | Platform ID |
| stopNameZh | string | Public stop name |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| stopId | stops |
| routeId + directionIndex | geometries |


<a id="source"></a>

## 🗂️ 來源與修正

由修正後 route directions 展開。

6A、6B 醫院段及所有 platform suffix 均使用修正值。

<a id="usage"></a>

## 🚀 使用方式

```js
const routeStops = rows.filter(
  (row) => row.routeId === "1" && row.directionIndex === 0,
).sort((left, right) => left.sequence - right.sequence);
```

<a id="verification"></a>

## ✅ 驗證與安全

2840 個 references 全部有效，每個 route-direction 的 sequence 連續。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

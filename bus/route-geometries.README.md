# 🗺️ Bus Route Geometries

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a> · <a href="README.md">Bus Data</a></p>

<p><kbd>JSON</kbd>
<kbd>112 LineStrings</kbd>
<kbd>GeoJSON</kbd></p>

> **每個現行巴士 route-direction 的 GeoJSON LineString。**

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

在地圖繪製貼合道路、橋樑及行車方向的路線線形。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Rows | 112 |
| Geometry | LineString |
| Coordinate order | longitude, latitude |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [route-geometries.json](route-geometries.json) |
| Root type | Array of geometry records |
| Primary key | `routeId + directionIndex` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| routeId | string | Route ID |
| directionIndex | integer | Direction index |
| geometry | GeoJSON LineString | Route path |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| routeId + directionIndex | routes and route-stops |


<a id="source"></a>

## 🗂️ 來源與修正

使用現行 public route geometry catalog。

只保留修正後 route-direction pairs；25AX stale reverse 及 route 36 已排除。

<a id="usage"></a>

## 🚀 使用方式

```js
const geometry = geometries.find(
  (item) => item.routeId === "1" && item.directionIndex === 0,
);
```

<a id="verification"></a>

## ✅ 驗證與安全

112 個 pairs 與 route directions 完全一致，所有 coordinates 有效。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

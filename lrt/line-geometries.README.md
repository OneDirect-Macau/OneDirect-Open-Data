# 🛤️ LRT Line Geometries

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a> · <a href="README.md">LRT Data</a></p>

<p><kbd>JSON</kbd>
<kbd>3 Lines</kbd>
<kbd>GeoJSON</kbd></p>

> **每條 LRT line 的 GeoJSON LineString。**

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

地圖繪製完整 LRT line path。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Rows | 3 |
| Geometry | LineString |
| Key | `lineId` |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [line-geometries.json](line-geometries.json) |
| Root type | Array of geometry records |
| Primary key | `lineId` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| lineId | string | LRT line ID |
| geometry | GeoJSON LineString | Line path |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| lineId | lines |


<a id="source"></a>

## 🗂️ 來源與修正

由現行 LRT line catalog 產生。

保留 source geometry，不做人工插值。

<a id="usage"></a>

## 🚀 使用方式

```js
const hengqinGeometry = geometries.find((item) => item.lineId === "hengqin");
```

<a id="verification"></a>

## ✅ 驗證與安全

驗證每條 line 均有一個 LineString，coordinates 均在合法 WGS 84 range。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

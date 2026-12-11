# 🚈 LRT Lines

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a> · <a href="README.md">LRT Data</a></p>

<p><kbd>JSON</kbd>
<kbd>3 Lines</kbd>
<kbd>Public IDs</kbd></p>

> **LRT line identity、名稱、顏色及站數。**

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

建立 line selector、line header 及 station membership summary。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Rows | 3 |
| Mode | lrt |
| Key | `lineId` |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [lines.json](lines.json) |
| Root type | Array of line objects |
| Primary key | `lineId` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| lineId | string | Stable line ID |
| nameZh / nameEn | string | Line names |
| mode | string | Fixed value lrt |
| color | string | Published line color |
| stationCount | integer | Source station count |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| lineId | line-stops, line-geometries, timetables |


<a id="source"></a>

## 🗂️ 來源與修正

由現行 LRT line catalog 產生。

未加入推測方向或額外路線。

<a id="usage"></a>

## 🚀 使用方式

```js
const taipa = lines.find((line) => line.lineId === "taipa");
```

<a id="verification"></a>

## ✅ 驗證與安全

驗證 3 個 unique line IDs 及 station count consistency。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

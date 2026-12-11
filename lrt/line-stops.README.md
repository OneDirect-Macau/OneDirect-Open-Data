# ➡️ LRT Line Stops

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a> · <a href="README.md">LRT Data</a></p>

<p><kbd>JSON</kbd>
<kbd>17 Rows</kbd>
<kbd>Source Order</kbd></p>

> **按 source order 排列的 LRT line-to-station sequence。**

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

建立 line detail、station order 及下一個站查詢。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Rows | 17 |
| Lines | 3 |
| Sequence | 1-based |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [line-stops.json](line-stops.json) |
| Root type | Array of line-stop rows |
| Primary key | `lineId + sequence` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| lineId | string | LRT line ID |
| sequence | integer | Source station order |
| stopId | string | LRT station ID |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| lineId | lines |
| stopId | stations |


<a id="source"></a>

## 🗂️ 來源與修正

保留 source line stations array order。

沒有自行加入 reverse direction。

<a id="usage"></a>

## 🚀 使用方式

```js
const taipaStops = lineStops
  .filter((row) => row.lineId === "taipa")
  .sort((left, right) => left.sequence - right.sequence);
```

<a id="verification"></a>

## ✅ 驗證與安全

驗證 line、station references 及每條 line 的連續 sequence。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

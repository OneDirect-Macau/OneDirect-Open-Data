# 🗂️ LRT Timetable Index

<p align="right"><strong>繁體中文</strong> · <a href="../../README.md">專案首頁</a> · <a href="../README.md">LRT Data</a></p>

<p><kbd>JSON</kbd>
<kbd>15 Station Files</kbd>
<kbd>14220 Rows</kbd>
<kbd>Edition 2026-09</kbd></p>

> **索引 15 個 station timetable JSON、筆數、line membership 及檔案位置。**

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

避免載入全部班次；先讀 index，再按需載入單一 station。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Stations | 15 |
| Rows | 14220 |
| Edition | 2026-09 |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [index.json](index.json) |
| Root type | Index object |
| Primary key | `stations[].stationId` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| edition | string | Timetable edition |
| serviceTypes | string[] | Available service types |
| timeConvention | string | Service-day time definition |
| stationCount / rowCount | integer | Aggregate counts |
| stations | array | Station metadata and relative file path |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| stations[].file | by-station JSON files |
| stationId | LRT stations |


<a id="source"></a>

## 🗂️ 來源與修正

由完整 2026-09 LRT timetable 分拆後建立。

移除 sourceImage；加入 computed departureTime 及 extended-clock fields。

<a id="usage"></a>

## 🚀 使用方式

```js
const station = index.stations.find((item) => item.stationId === "Lotus");
const timetable = await import(`./${station.file}`, { with: { type: "json" } });
```

<a id="verification"></a>

## ✅ 驗證與安全

15 個 station entries 全部存在，rowCount 合計 14220。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

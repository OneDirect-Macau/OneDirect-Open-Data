# 🚉 氹仔碼頭 Station Timetable

<p align="right"><strong>繁體中文</strong> · <a href="../../../README.md">專案首頁</a> · <a href="README.md">Station timetable index</a></p>

<p><kbd>Taipa_Ferry_Terminal</kbd>
<kbd>Taipa Ferry Terminal</kbd>
<kbd>517 Departures</kbd>
<kbd>Edition 2026-09</kbd></p>

> **Taipa Ferry Terminal（氹仔碼頭）全部 LRT departures，服務 taipa。**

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

只載入 氹仔碼頭 的班次，供 station detail、next departure 及 service-day lookup。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Station ID | `Taipa_Ferry_Terminal` |
| Chinese name | 氹仔碼頭 |
| English name | Taipa Ferry Terminal |
| Lines | taipa |
| Rows | 517 |
| Edition | 2026-09 |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [Taipa_Ferry_Terminal.json](Taipa_Ferry_Terminal.json) |
| Root type | Station timetable object |
| Primary key | `lineId + directionIndex + serviceType + departureSeconds` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| stationId | string | Owning station ID |
| nameZh / nameEn | string | Station names |
| edition | string | Published timetable edition |
| serviceTypes | string[] | Available service types |
| timeConvention | string | Service-day time convention |
| lineIds | string[] | Lines represented in this file |
| rowCount | integer | Number of departures |
| rows | array | Departure rows |
| lineId | string | LRT line ID |
| stationId | string | Station ID |
| directionIndex | integer | Direction 0 or 1 |
| serviceType | string | mon_thu, friday, or sat_sun |
| departureSeconds | integer | Seconds from the service-day start |
| departureTime | string | Extended clock, including 24:xx values |
| serviceDayOffset | integer | Whole days beyond the nominal service date |
| secondsAfterMidnight | integer | Seconds after the most recent midnight |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| stationId | LRT stations |
| lineIds | LRT lines |
| file | timetables index |


<a id="source"></a>

## 🗂️ 來源與修正

由 2026-09 LRT timetable edition 分拆，station identity 對應公共 station catalog。

只保留 517 筆有效的 Taipa_Ferry_Terminal departures；移除 sourceImage；computed time fields 已補齊。

<a id="usage"></a>

## 🚀 使用方式

```js
import timetable from "./Taipa_Ferry_Terminal.json" with { type: "json" };
const mondayToThursday = timetable.rows.filter(
  (row) => row.serviceType === "mon_thu",
);
```

<a id="verification"></a>

## ✅ 驗證與安全

此檔必須有 517 rows；station ID、line membership、service type、extended clock 及 unique row key 均納入檢查。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../../../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../../../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

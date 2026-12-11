# ⏱️ Bus Schedules

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a> · <a href="README.md">Bus Data</a></p>

<p><kbd>JSON</kbd>
<kbd>563 Rows</kbd>
<kbd>Route-level</kbd></p>

> **Route-level 服務日、時段及班距資料。**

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

顯示 service window、headway range 及 no-service period。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Rows | 563 |
| No-service rows | present |
| Time basis | Minutes after midnight |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [schedules.json](schedules.json) |
| Root type | Array of schedule rows |
| Primary key | `scheduleId` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| scheduleId | string | Stable row ID |
| routeId | string | Route ID |
| servicePeriod | string | Source service-day text |
| start / end | string or null | Clock values |
| startMinutes / endMinutes | integer or null | Minute values |
| minFrequencyMinutes / maxFrequencyMinutes | integer or null | Headway range |
| noService | boolean | Explicit service suspension |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| routeId | routes |


<a id="source"></a>

## 🗂️ 來源與修正

由修正後 route schedule catalog 展開。

MT2 已更新為現行 06:50–23:40 service pattern。

<a id="usage"></a>

## 🚀 使用方式

```js
const mt2 = schedules.filter((row) => row.routeId === "MT2");
```

<a id="verification"></a>

## ✅ 驗證與安全

驗證 route references、clock format、frequency values 及 no-service consistency。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🚉 馬會 輕軌班次 | Jockey Club LRT Timetable

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [Jockey_Club.json](Jockey_Club.json) |
| Root type | Station timetable object |
| Primary key | `lineId + directionIndex + serviceType + departureSeconds` |
| Rows | 1027 |

**用途：** 只載入 馬會 的班次，服務 taipa。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| stationId | string | 所屬 station ID |
| nameZh / nameEn | string | 車站名稱 |
| edition | string | 班次表版本 |
| lineIds | string[] | 此檔包含的 LRT lines |
| rowCount | integer | 班次筆數 |
| rows | array | Departure rows |

**來源：** 由 2026-09 LRT timetable edition 分拆，車站資料對應公開 station catalogue。

**修正／覆蓋：** 只保留 1027 筆有效班次；移除 sourceImage 並補齊 extended-clock fields。

**使用方式：**

```js
import timetable from "./Jockey_Club.json" with { type: "json" };
const departures = timetable.rows.filter((row) => row.serviceType === "mon_thu");
```


**驗證：** 驗證 1027 rows、station ID、line membership、extended clock 及 unique row keys。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [Jockey_Club.json](Jockey_Club.json) |
| Root type | Station timetable object |
| Primary key | `lineId + directionIndex + serviceType + departureSeconds` |
| Rows | 1027 |

**Purpose:** Provides only the Jockey Club departures for taipa.

| Field | Type | Description |
| --- | --- | --- |
| stationId | string | Owning station ID |
| nameZh / nameEn | string | Station names |
| edition | string | Timetable edition |
| lineIds | string[] | LRT lines represented in this file |
| rowCount | integer | Departure count |
| rows | array | Departure rows |

**Source:** Split from the 2026-09 LRT timetable edition; station identity follows the public station catalogue.

**Corrections / overrides:** Only the 1027 valid departures are retained; source-image metadata was removed and extended-clock fields were completed.

**Usage:**

```js
import timetable from "./Jockey_Club.json" with { type: "json" };
const departures = timetable.rows.filter((row) => row.serviceType === "mon_thu");
```


**Verification:** Verifies 1027 rows, station ID, line membership, extended clock values, and unique row keys.

## 📄 Licence

Apache-2.0. See [LICENSE](../../../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# ⏱️ 巴士服務時段 | Bus Schedules

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [schedules.json](schedules.json) |
| Root type | Array of schedule rows |
| Primary key | `scheduleId` |
| Rows | 563 |

**用途：** 提供 route-level 服務日、時段及班距資料。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| scheduleId | string | 穩定行列 ID |
| routeId | string | 路線 ID |
| servicePeriod | string | 來源服務日說明 |
| start / end | string or null | 時段時間 |
| minFrequencyMinutes / maxFrequencyMinutes | integer or null | 班距範圍 |
| noService | boolean | 是否明確不提供服務 |

**來源：** 由修正後的 route schedule catalogue 展開。

**修正／覆蓋：** MT2 已更新為現行 06:50–23:40 服務模式。



**驗證：** 驗證 route references、時間格式、班距值及 no-service consistency。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [schedules.json](schedules.json) |
| Root type | Array of schedule rows |
| Primary key | `scheduleId` |
| Rows | 563 |

**Purpose:** Provides route-level service days, operating windows, and headway bands.

| Field | Type | Description |
| --- | --- | --- |
| scheduleId | string | Stable row ID |
| routeId | string | Route ID |
| servicePeriod | string | Source service-day description |
| start / end | string or null | Service-window times |
| minFrequencyMinutes / maxFrequencyMinutes | integer or null | Headway range |
| noService | boolean | Explicit service suspension |

**Source:** Expanded from the corrected route-schedule catalogue.

**Corrections / overrides:** MT2 was updated to the current 06:50–23:40 service pattern.



**Verification:** Verifies route references, time formats, frequency values, and no-service consistency.

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

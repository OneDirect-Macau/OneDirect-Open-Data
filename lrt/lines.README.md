<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🚈 輕軌路線 | LRT Lines

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [lines.json](lines.json) |
| Root type | Array of line objects |
| Primary key | `lineId` |
| Rows | 3 |

**用途：** 提供 line identity、中英文名稱、顏色及站數。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| lineId | string | 穩定 line ID |
| nameZh / nameEn | string | 路線名稱 |
| mode | string | 固定為 lrt |
| color | string | 公開路線顏色 |
| stationCount | integer | 來源站數 |

**來源：** 由現行 LRT line catalogue 產生。

**修正／覆蓋：** 沒有加入推測方向或額外路線。



**驗證：** 驗證 unique line IDs 及 station count consistency。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [lines.json](lines.json) |
| Root type | Array of line objects |
| Primary key | `lineId` |
| Rows | 3 |

**Purpose:** Provides line identity, names, colour, and station counts.

| Field | Type | Description |
| --- | --- | --- |
| lineId | string | Stable line ID |
| nameZh / nameEn | string | Line names |
| mode | string | Fixed value lrt |
| color | string | Published line colour |
| stationCount | integer | Source station count |

**Source:** Generated from the current LRT line catalogue.

**Corrections / overrides:** No inferred directions or additional lines were introduced.



**Verification:** Verifies unique line IDs and station-count consistency.

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

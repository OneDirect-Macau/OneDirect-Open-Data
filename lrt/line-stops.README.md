<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# ➡️ 輕軌路線站序 | LRT Line Stops

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [line-stops.json](line-stops.json) |
| Root type | Array of line-stop rows |
| Primary key | `lineId + sequence` |
| Rows | 17 |

**用途：** 提供依來源順序排列的 line-to-station sequence。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| lineId | string | LRT line ID |
| sequence | integer | 來源站序 |
| stopId | string | LRT station ID |

**來源：** 保留來源 line stations array order。

**修正／覆蓋：** 沒有自行加入反向方向。



**驗證：** 驗證 line／station references 及連續 sequence。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [line-stops.json](line-stops.json) |
| Root type | Array of line-stop rows |
| Primary key | `lineId + sequence` |
| Rows | 17 |

**Purpose:** Provides line-to-station sequences in source order.

| Field | Type | Description |
| --- | --- | --- |
| lineId | string | LRT line ID |
| sequence | integer | Source station order |
| stopId | string | LRT station ID |

**Source:** Retains the source line-stations array order.

**Corrections / overrides:** No reverse direction was inferred.



**Verification:** Verifies line and station references and contiguous sequences.

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

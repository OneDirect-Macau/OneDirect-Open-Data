<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🛤️ 輕軌路線線形 | LRT Line Geometries

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [line-geometries.json](line-geometries.json) |
| Root type | Array of geometry records |
| Primary key | `lineId` |
| Rows | 3 |

**用途：** 提供每條 LRT line 的 GeoJSON LineString。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| lineId | string | LRT line ID |
| geometry | GeoJSON LineString | 路線線形 |

**來源：** 由現行 LRT line catalogue 產生。

**修正／覆蓋：** 保留來源 geometry，沒有人工插值。



**驗證：** 驗證每條 line 均有一個有效 LineString。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [line-geometries.json](line-geometries.json) |
| Root type | Array of geometry records |
| Primary key | `lineId` |
| Rows | 3 |

**Purpose:** Provides a GeoJSON LineString for every LRT line.

| Field | Type | Description |
| --- | --- | --- |
| lineId | string | LRT line ID |
| geometry | GeoJSON LineString | Line path |

**Source:** Generated from the current LRT line catalogue.

**Corrections / overrides:** Source geometry is retained without manual interpolation.



**Verification:** Verifies that every line has one valid LineString.

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

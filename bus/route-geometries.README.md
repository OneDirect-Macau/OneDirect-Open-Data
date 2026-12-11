<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🗺️ 巴士路線線形 | Bus Route Geometries

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [route-geometries.json](route-geometries.json) |
| Root type | Array of geometry records |
| Primary key | `routeId + directionIndex` |
| Rows | 112 |

**用途：** 提供每個現行 route-direction 的 GeoJSON LineString。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| routeId | string | 路線 ID |
| directionIndex | integer | 方向索引 |
| geometry | GeoJSON LineString | 路線線形 |

**來源：** 使用現行 public route geometry catalogue。

**修正／覆蓋：** 只保留有效 route-direction pair；25AX stale reverse 及 route 36 已排除。



**驗證：** 驗證 pair coverage、GeoJSON type、coordinate order 及 WGS 84 ranges。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [route-geometries.json](route-geometries.json) |
| Root type | Array of geometry records |
| Primary key | `routeId + directionIndex` |
| Rows | 112 |

**Purpose:** Provides a GeoJSON LineString for every current route direction.

| Field | Type | Description |
| --- | --- | --- |
| routeId | string | Route ID |
| directionIndex | integer | Direction index |
| geometry | GeoJSON LineString | Route path |

**Source:** Uses the current public route-geometry catalogue.

**Corrections / overrides:** Only valid route-direction pairs remain; stale 25AX reverse geometry and route 36 were excluded.



**Verification:** Verifies pair coverage, GeoJSON type, coordinate order, and WGS 84 ranges.

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

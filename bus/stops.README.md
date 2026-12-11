<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 📍 巴士站點 | Bus Stops

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [stops.json](stops.json) |
| Root type | Array of stop objects |
| Primary key | `stopId` |
| Rows | 597 |

**用途：** 提供平台／月台站點、parent station、座標及 route membership。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| stopId | string | 平台或月台 ID |
| parentStopId | string | 共用 parent station ID |
| nameZh | string | 中文站名 |
| mode | string | 固定為 bus |
| coordinates | object | 緯度及經度 |
| routeIds | string[] | 服務此站的路線 |

**來源：** 由修正後的 platform-level bus stop catalogue 產生。

**修正／覆蓋：** 共用 parent ID 已解析至實際 platform／berth；route membership 已對齊現行路線。



**驗證：** 驗證 unique stop IDs、parent relationships、WGS 84 ranges 及 route references。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [stops.json](stops.json) |
| Root type | Array of stop objects |
| Primary key | `stopId` |
| Rows | 597 |

**Purpose:** Provides platform or berth stops, parent-station relationships, coordinates, and route membership.

| Field | Type | Description |
| --- | --- | --- |
| stopId | string | Platform or berth ID |
| parentStopId | string | Shared parent-station ID |
| nameZh | string | Chinese stop name |
| mode | string | Fixed value bus |
| coordinates | object | Latitude and longitude |
| routeIds | string[] | Routes serving this platform |

**Source:** Generated from the corrected platform-level bus-stop catalogue.

**Corrections / overrides:** Shared parent IDs were resolved to the actual platform or berth; route membership was aligned with the current route list.



**Verification:** Verifies unique stop IDs, parent relationships, WGS 84 ranges, and route references.

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

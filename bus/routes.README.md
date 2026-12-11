<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🧭 巴士路線 | Bus Routes

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [routes.json](routes.json) |
| Root type | Array of route objects |
| Primary key | `routeId` |
| Rows | 91 |

**用途：** 提供路線搜尋、循環／雙向類型及方向摘要。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| routeId | string | 公開路線編號 |
| nameZh | string | 中文路線名稱及起終點 |
| mode | string | 固定為 bus |
| routeType | string | 2-way 或 circular |
| directionCount | integer | 方向數 |
| directions | array | 方向索引、名稱、起點、終點及站數 |

**來源：** 由修正後的 OneDirect transit catalogue 產生，快照日期為 2026-11-29。

**修正／覆蓋：** 6A、6B、MT2 及 25AX 的錯誤資料已直接覆蓋，過時路線 36 已移除。

**使用方式：**

```js
import routes from "./routes.json" with { type: "json" };
const route = routes.find((item) => item.routeId === "MT2");
```


**驗證：** 驗證 unique route IDs、direction counts 及 direction arrays 一致性。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [routes.json](routes.json) |
| Root type | Array of route objects |
| Primary key | `routeId` |
| Rows | 91 |

**Purpose:** Supports route search, circular/two-way classification, and direction summaries.

| Field | Type | Description |
| --- | --- | --- |
| routeId | string | Public route number |
| nameZh | string | Chinese route name and endpoints |
| mode | string | Fixed value bus |
| routeType | string | 2-way or circular |
| directionCount | integer | Number of directions |
| directions | array | Direction index, name, origin, destination, and stop count |

**Source:** Generated from the corrected OneDirect transit catalogue snapshot dated 29 November 2026.

**Corrections / overrides:** Incorrect 6A, 6B, MT2, and 25AX records were overwritten directly; obsolete route 36 was removed.

**Usage:**

```js
import routes from "./routes.json" with { type: "json" };
const route = routes.find((item) => item.routeId === "MT2");
```


**Verification:** Verifies unique route IDs, direction counts, and direction-array consistency.

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🛣️ 巴士路線站序 | Bus Route Stops

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [route-stops.json](route-stops.json) |
| Root type | Array of route-stop rows |
| Primary key | `routeId + directionIndex + sequence` |
| Rows | 2840 |

**用途：** 提供每個巴士方向的一站一列有序站序。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| routeId | string | 路線 ID |
| directionIndex | integer | 方向索引 |
| directionName | string | Forward 或 Backward |
| sequence | integer | 由 1 開始的站序 |
| stopId | string | Platform ID |
| stopNameZh | string | 公開中文站名 |

**來源：** 由修正後的 route direction arrays 展開。

**修正／覆蓋：** 6A、6B 醫院段及 platform suffix 均使用修正資料。



**驗證：** 驗證全部 stop references 及 route-direction 的連續 sequence。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [route-stops.json](route-stops.json) |
| Root type | Array of route-stop rows |
| Primary key | `routeId + directionIndex + sequence` |
| Rows | 2840 |

**Purpose:** Provides ordered, one-stop-per-row sequences for every bus direction.

| Field | Type | Description |
| --- | --- | --- |
| routeId | string | Route ID |
| directionIndex | integer | Direction index |
| directionName | string | Forward or Backward |
| sequence | integer | One-based stop order |
| stopId | string | Platform ID |
| stopNameZh | string | Public Chinese stop name |

**Source:** Expanded from the corrected route-direction arrays.

**Corrections / overrides:** Routes 6A and 6B use the corrected hospital sequences, and platform suffixes use corrected values.



**Verification:** Verifies all stop references and contiguous route-direction sequences.

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

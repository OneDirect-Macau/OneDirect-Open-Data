<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🚉 輕軌車站 | LRT Stations

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [stations.json](stations.json) |
| Root type | Array of station objects |
| Primary key | `stopId` |
| Rows | 15 |

**用途：** 提供車站名稱、座標及 line membership。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| stopId | string | 車站 ID |
| nameZh / nameEn / namePt | string | 車站名稱 |
| mode | string | 固定為 lrt |
| coordinates | object | 緯度及經度 |
| lineIds | string[] | 服務此站的 LRT lines |

**來源：** 由現行 LRT station catalogue 產生。

**修正／覆蓋：** 保留來源名稱、葡文名稱及座標，沒有推測合併。



**驗證：** 驗證 unique station IDs、line references 及 WGS 84 ranges。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [stations.json](stations.json) |
| Root type | Array of station objects |
| Primary key | `stopId` |
| Rows | 15 |

**Purpose:** Provides station names, coordinates, and line membership.

| Field | Type | Description |
| --- | --- | --- |
| stopId | string | Station ID |
| nameZh / nameEn / namePt | string | Station names |
| mode | string | Fixed value lrt |
| coordinates | object | Latitude and longitude |
| lineIds | string[] | LRT lines serving the station |

**Source:** Generated from the current LRT station catalogue.

**Corrections / overrides:** Source names, Portuguese names, and coordinates were retained without inferred merges.



**Verification:** Verifies unique station IDs, line references, and WGS 84 ranges.

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

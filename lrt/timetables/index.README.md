<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🗂️ 輕軌班次索引 | LRT Timetable Index

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [index.json](index.json) |
| Root type | Index object |
| Primary key | `stations[].stationId` |
| Rows | 15 |

**用途：** 索引 15 個 station timetable、筆數、line membership 及檔案位置。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| edition | string | Timetable edition |
| serviceTypes | string[] | Service-day types |
| stationCount / rowCount | integer | 合計筆數 |
| stations | array | Station metadata 及 relative file path |

**來源：** 由 2026-09 LRT timetable 分拆後建立。

**修正／覆蓋：** 移除 sourceImage，保留 14,220 筆班次並加入 computed time fields。



**驗證：** 驗證 station entries、row totals 及 file references。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [index.json](index.json) |
| Root type | Index object |
| Primary key | `stations[].stationId` |
| Rows | 15 |

**Purpose:** Indexes the 15 station timetables, row counts, line membership, and file paths.

| Field | Type | Description |
| --- | --- | --- |
| edition | string | Timetable edition |
| serviceTypes | string[] | Service-day types |
| stationCount / rowCount | integer | Aggregate counts |
| stations | array | Station metadata and relative file paths |

**Source:** Created after splitting the September 2026 LRT timetable by station.

**Corrections / overrides:** Source-image metadata was removed; all 14,220 departures and computed time fields were retained.



**Verification:** Verifies station entries, row totals, and file references.

## 📄 Licence

Apache-2.0. See [LICENSE](../../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

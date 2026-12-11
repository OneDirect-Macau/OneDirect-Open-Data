<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🧪 Release Verifier | Release Verifier

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [verify.mjs](verify.mjs) |
| Root type | ES module |
| Primary key | process exit code |
| Rows | — |

**用途：** 驗證 JSON、references、coordinates、timelines、checksums、README coverage 及敏感資料。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| Route checks | validation | Routes、stops 及 geometry |
| LRT checks | validation | Lines、stations 及 station files |
| Documentation checks | validation | READMEs 及 local links |
| Sensitive scan | validation | Active secret patterns |

**來源：** 無 external dependencies 的本資料集專用 verifier。

**修正／覆蓋：** 排除 .git metadata 及 SVG XML namespace，避免 false positives。

**使用方式：**

```bash
node verify.mjs
```


**驗證：** Exit code 0 代表 passed；非零代表 failed。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [verify.mjs](verify.mjs) |
| Root type | ES module |
| Primary key | process exit code |
| Rows | — |

**Purpose:** Validates JSON, references, coordinates, timetables, checksums, README coverage, and sensitive data.

| Field | Type | Description |
| --- | --- | --- |
| Route checks | validation | Routes, stops, and geometry |
| LRT checks | validation | Lines, stations, and station files |
| Documentation checks | validation | READMEs and local links |
| Sensitive scan | validation | Active secret patterns |

**Source:** A dataset-specific verifier with no external dependencies.

**Corrections / overrides:** Excludes .git metadata and the standard SVG XML namespace to avoid false positives.

**Usage:**

```bash
node verify.mjs
```


**Verification:** Exit code 0 means passed; any non-zero exit code means failed.

## 📄 Licence

Apache-2.0. See [LICENSE](LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

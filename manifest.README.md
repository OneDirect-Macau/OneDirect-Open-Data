<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🧾 資料 Manifest | Dataset Manifest

> **語言原則／Language policy:** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules. 英文（UK）為權威版本；繁中版本須保持相同範圍、數值、修正與安全規則。

<a id="zh-hant"></a>

## 繁體中文

| 項目 | 值 |
| --- | --- |
| 檔案 | [manifest.json](manifest.json) |
| Root type | Manifest object |
| Primary key | `files.<relativePath>` |
| Rows | 25 |

**用途：** 提供版本、筆數、來源 fingerprint 及輸出 checksum。

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| version / updatedAt | string | Release identity |
| counts | object | 公開筆數 |
| sourceHashes | object | 來源 SHA-256 |
| files | object | 輸出 SHA-256 及 byte size |

**來源：** 由 release build 使用的公開來源 metadata 產生。

**修正／覆蓋：** 已反映 per-station timetable split 及最新文件版本。



**驗證：** 每個 files entry 均重算 SHA-256 及 byte size。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative. The Traditional Chinese section must remain materially aligned.

| Item | Value |
| --- | --- |
| File | [manifest.json](manifest.json) |
| Root type | Manifest object |
| Primary key | `files.<relativePath>` |
| Rows | 25 |

**Purpose:** Provides version data, row counts, source fingerprints, and output checksums.

| Field | Type | Description |
| --- | --- | --- |
| version / updatedAt | string | Release identity |
| counts | object | Published row counts |
| sourceHashes | object | Source SHA-256 fingerprints |
| files | object | Output SHA-256 and byte size |

**Source:** Generated from the public source metadata used by the release build.

**Corrections / overrides:** Reflects the per-station timetable split and the latest documentation version.



**Verification:** Every files entry is checked against a recomputed SHA-256 hash and byte size.

## 📄 Licence

Apache-2.0. See [LICENSE](LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

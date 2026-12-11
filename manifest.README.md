# 🧾 Dataset Manifest

<p align="right"><strong>繁體中文</strong> · <a href="README.md">專案首頁</a> · <a href="README.md">undefined</a></p>

<p><kbd>JSON</kbd>
<kbd>25 Data Files</kbd>
<kbd>SHA-256</kbd></p>

> **Release metadata、data counts、source fingerprints 及 output checksums。**

## 🧭 目錄

- [用途](#purpose)
- [資料一覽](#glance)
- [檔案結構](#structure)
- [來源與修正](#source)
- [使用方式](#usage)
- [驗證與安全](#verification)
- [License](#license)

<a id="purpose"></a>

## 🌐 用途

為 downstream consumer 提供版本、筆數及檔案完整性檢查。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Version | `2026.12.11` |
| Updated | 2026-12-11 |
| Hashed files | 25 |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [manifest.json](manifest.json) |
| Root type | Manifest object |
| Primary key | `files.<relativePath>` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| dataset | string | Dataset name |
| version / updatedAt | string | Release identity |
| license | string | Apache-2.0 |
| coordinateReferenceSystem | string | WGS 84 |
| lrtTimetableEdition | string | Timetable edition |
| counts | object | Published row counts |
| sourceHashes | object | Source fingerprints |
| files | object | Output SHA-256 and byte size |



<a id="source"></a>

## 🗂️ 來源與修正

由 build release 時使用的公開 source metadata 產生。

已反映 station timetable split 後的 25 個 hashed data files。

<a id="usage"></a>

## 🚀 使用方式

```bash
jq '.counts' manifest.json
```

<a id="verification"></a>

## ✅ 驗證與安全

所有 `manifest.files` entries 均由 verifier 重算 SHA-256 及 byte size。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

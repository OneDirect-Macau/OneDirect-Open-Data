# 📝 Changelog

<p align="right"><strong>繁體中文</strong> · <a href="README.md">專案首頁</a> · <a href="README.md">undefined</a></p>

<p><kbd>Markdown</kbd>
<kbd>Corrections</kbd>
<kbd>Audit Trail</kbd></p>

> **記錄本次 public release 的修正、覆蓋及排除項目。**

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

追蹤錯誤資料如何被修正，以及哪些不可公開內容已被過濾。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Updated | 2026-12-11 |
| Correction groups | bus, LRT, security |
| License | Apache-2.0 |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [CHANGELOG.md](CHANGELOG.md) |
| Root type | Markdown document |
| Primary key | release date |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| Corrected or overwritten | section | Rows replaced with corrected values |
| Sanitized or excluded | section | Removed metadata and non-public content |
| Added | section | New structure and verification features |



<a id="source"></a>

## 🗂️ 來源與修正

由資料修正、分拆及去敏化紀錄整理。

本文件就是 correction log。

<a id="usage"></a>

## 🚀 使用方式

閱讀 [CHANGELOG.md](./CHANGELOG.md) 後，可對照 manifest fingerprints 及 verification report。

<a id="verification"></a>

## ✅ 驗證與安全

文件內列出的 counts 與現行 release 一致。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

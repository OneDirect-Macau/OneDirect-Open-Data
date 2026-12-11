# 🧪 Release Verifier

<p align="right"><strong>繁體中文</strong> · <a href="README.md">專案首頁</a> · <a href="README.md">undefined</a></p>

<p><kbd>Node.js 20+</kbd>
<kbd>Zero Dependencies</kbd>
<kbd>Checksums</kbd></p>

> **檢查 JSON、跨檔 references、coordinates、timeline rows、checksums 及敏感資料。**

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

在任何 release 或 push 前提供 deterministic quality gate。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Command | `node verify.mjs` |
| Runtime | Node.js 20+ |
| Output | `verification.json` |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [verify.mjs](verify.mjs) |
| Root type | ES module |
| Primary key | process exit code |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| Route checks | validation | IDs, directions, stops, geometries |
| LRT checks | validation | Lines, stations, station timetable files |
| Timetable checks | validation | Extended clock and unique rows |
| Documentation checks | validation | Directory READMEs, companion READMEs, and local links |
| Sensitive scan | validation | Active secret patterns outside .git |
| Manifest checks | validation | SHA-256 and byte sizes |



<a id="source"></a>

## 🗂️ 來源與修正

針對本資料集 schema 編寫，無 external dependencies。

Git metadata 已排除，避免正常 clone 的 .git 記錄造成 false positive。

<a id="usage"></a>

## 🚀 使用方式

```bash
node verify.mjs
```

<a id="verification"></a>

## ✅ 驗證與安全

Exit code 0 代表 passed；非零代表 verification failed。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

# ✅ Verification Report

<p align="right"><strong>繁體中文</strong> · <a href="README.md">專案首頁</a> · <a href="README.md">undefined</a></p>

<p><kbd>JSON</kbd>
<kbd>Passed</kbd>
<kbd>0 Sensitive Matches</kbd></p>

> **最近一次結構、關聯、checksum 及敏感資料掃描結果。**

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

提供可 machine-readable 的 release quality gate。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Status | `passed` |
| Checked | 2026-12-11 |
| LRT station files | 15 |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [verification.json](verification.json) |
| Root type | Verification object |
| Primary key | `status` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| status | string | passed or failed |
| checkedAt | string | Verification date |
| errors | string[] | Failure messages |
| checks | object | Reference and coverage counts |
| counts | object | Dataset totals |
| sensitiveScan | object | Scan scope and matches |



<a id="source"></a>

## 🗂️ 來源與修正

由 verify.mjs 執行後生成。

每次 data、README、manifest 或 checksum 變更後應重新生成。

<a id="usage"></a>

## 🚀 使用方式

```bash
jq '.status, .errors, .sensitiveScan.matches' verification.json
```

<a id="verification"></a>

## ✅ 驗證與安全

最新狀態必須為 passed，errors 必須為空，sensitive scan matches 必須為 0。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>

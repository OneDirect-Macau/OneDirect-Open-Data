# 🖼️ LRT Data Banner

<p align="right"><strong>繁體中文</strong> · <a href="../../README.md">專案首頁</a> · <a href="README.md">README assets</a></p>

<p><kbd>SVG</kbd>
<kbd>1600 px</kbd>
<kbd>Offline</kbd></p>

> **LRT README 使用的 line、station 及 timetable banner。**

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

提供 inline、offline 的 README visual identity，不依賴第三方圖片服務。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Format | SVG |
| Width | 1600 px |
| External dependencies | 0 |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [lrt-data-banner.svg](lrt-data-banner.svg) |
| Root type | SVG document |
| Primary key | file name |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| viewBox | attribute | Responsive 1600-wide artwork |
| title / desc | SVG metadata | Accessible title and description |
| paths / circles | SVG shapes | Route and station illustration |
| text | SVG text | Bilingual project identity |



<a id="source"></a>

## 🗂️ 來源與修正

為本 repository 設計的 original vector artwork。

不包含 remote URL、外部 font、tracking 或敏感 metadata。

<a id="usage"></a>

## 🚀 使用方式

```html
<img src="./lrt-data-banner.svg" alt="LRT Data Banner" width="100%" />
```

<a id="verification"></a>

## ✅ 驗證與安全

SVG 可被 XML parser 讀取，沒有 external asset references。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>
